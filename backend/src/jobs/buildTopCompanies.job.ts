import cron from "node-cron";
import { QueryTypes } from "sequelize";
import db from "../config/db";
import TopCompanyByVacancies from "../models/social/suggestions/TopCompanyByVacancies";

const TOP_COMPANIES_LIMIT = 300;

const rebuildTopCompanies = async () => {
    const t = await db.transaction();

    try {
        // Ranking global de empresas (users role=company) por vacantes ACTIVAS.
        const rows = await db.query<{ userId: number; rank: number }>(
            `
            SELECT
                user_id AS "userId",
                ROW_NUMBER() OVER (
                    ORDER BY active_count DESC, user_id DESC
                ) - 1 AS "rank"
            FROM (
                SELECT
                    u.id AS user_id,
                    COUNT(v.id) AS active_count
                FROM "Company" c
                INNER JOIN "User" u ON u.id = c."userId"
                LEFT JOIN "Vacancy" v
                    ON v."companyId" = c.id
                    AND v."isPaused" = false
                    AND v."limitDate" >= CURRENT_DATE
                WHERE u."isAccountActive" = true
                GROUP BY u.id
                HAVING COUNT(v.id) > 0
            ) t
            ORDER BY "rank"
            LIMIT :limit
            `,
            {
                replacements: { limit: TOP_COMPANIES_LIMIT },
                type: QueryTypes.SELECT,
                transaction: t
            }
        );

        await TopCompanyByVacancies.destroy({
            where: {},
            truncate: true,
            transaction: t
        });

        if (rows.length > 0) {
            await TopCompanyByVacancies.bulkCreate(
                rows.map(r => ({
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

export const startBuildTopCompaniesJob = () => {
    cron.schedule(
       "10 0 * * *",
        async () => {
            console.log("Building top companies by vacancies...");
            try {
                const count = await rebuildTopCompanies();
                console.log(`Top companies rebuilt. total=${count}`);
            } catch (error) {
                console.error("Error building top companies", error);
            }
        },
        {
            timezone: "America/Mexico_City"
        }
    );
};