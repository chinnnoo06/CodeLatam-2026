import cron from "node-cron";
import { QueryTypes } from "sequelize";
import db from "../config/db";
import User from "../models/user/User";
import SuggestedCandidate from "../models/social/suggestions/SuggestedCandidate";

const SUGGESTIONS_PER_USER = 300;

const rebuildSuggestionsForOwner = async (ownerId: number) => {
    const t = await db.transaction();

    try {
        // 1) Genera candidatos ordenados y ya con rank cocido.
        //    Orden: seguidos en común DESC -> mismo estado DESC -> recencia DESC -> id DESC
        const rows = await db.query<{ userId: number; rank: number }>(
            `
            SELECT
                candidate_id AS "userId",
                ROW_NUMBER() OVER (
                    ORDER BY
                        mutual_follows DESC,
                        same_state DESC,
                        created_at DESC,
                        candidate_id DESC
                ) - 1 AS "rank"
            FROM (
                SELECT
                    u.id AS candidate_id,
                    u."createdAt" AS created_at,
                    (cand."stateId" = owner_cand."stateId")::int AS same_state,
                    COUNT(f2.id) AS mutual_follows
                FROM "User" u
                INNER JOIN "Candidate" cand ON cand."userId" = u.id
                CROSS JOIN (
                    SELECT c."stateId"
                    FROM "Candidate" c
                    WHERE c."userId" = :ownerId
                ) owner_cand
                LEFT JOIN "Follow" f1 ON f1."followerId" = :ownerId
                LEFT JOIN "Follow" f2
                    ON f2."followerId" = f1."followedId"
                    AND f2."followedId" = u.id
                WHERE
                    u.role = 'candidate'
                    AND u.id <> :ownerId
                    AND u."isAccountActive" = true
                    AND u.id NOT IN (
                        SELECT "followedId" FROM "Follow" WHERE "followerId" = :ownerId
                    )
                GROUP BY u.id, u."createdAt", cand."stateId", owner_cand."stateId"
            ) t
            ORDER BY "rank"
            LIMIT :limit
            `,
            {
                replacements: { ownerId, limit: SUGGESTIONS_PER_USER },
                type: QueryTypes.SELECT,
                transaction: t
            }
        );

        // 2) Swap atómico: fuera las viejas, dentro las nuevas.
        await SuggestedCandidate.destroy({
            where: { ownerId },
            transaction: t
        });

        if (rows.length > 0) {
            await SuggestedCandidate.bulkCreate(
                rows.map(r => ({
                    ownerId,
                    userId: r.userId,
                    rank: r.rank
                })),
                { transaction: t }
            );
        }

        await t.commit();
        return rows.length;
    } catch (error) {
        await t.rollback();
        throw error;
    }
};

export const startBuildSuggestionsJob = () => {
    cron.schedule(
        "5 0 * * *",
        async () => {
            console.log("Building candidate suggestions...");

            try {
                const owners = await User.findAll({
                    attributes: ["id"],
                    where: { isAccountActive: true },
                    raw: true
                });

                let ok = 0;
                let failed = 0;

                for (const owner of owners) {
                    try {
                        await rebuildSuggestionsForOwner(owner.id);
                        ok++;
                    } catch (err) {
                        failed++;
                        console.error(`Suggestions failed for user ${owner.id}`, err);
                    }
                }

                console.log(`Suggestions rebuilt. ok=${ok} failed=${failed}`);
            } catch (error) {
                console.error("Error building suggestions", error);
            }
        },
        {
            timezone: "America/Mexico_City"
        }
    );
};