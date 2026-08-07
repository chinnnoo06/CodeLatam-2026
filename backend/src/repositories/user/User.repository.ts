import User from "../../models/user/User"
import { CreationAttributes, Op, Order, Sequelize, Transaction, fn, col, where as sequelizeWhere } from "sequelize"
import { SearchUsersQuery, TopUserSuggestionQuery } from "../../types/user/user.type"
import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"
import { buildRootUserSearchCondition } from "../../utils/db/buildRootUserSearchCondition"
import { buildRootUserSearchOrder } from "../../utils/db/buildRootUserSearchOrder"

export const userRepository = {

    async findByEmail(email: User["email"], transaction?: Transaction) {
        return User.findOne({
            where: sequelizeWhere(
                fn('LOWER', col('email')),
                email.toLowerCase()
            ),
            transaction
        })
    },
    async findByUserName(userName: User['userName'], transaction?: Transaction) {
        return User.findOne({
            where: sequelizeWhere(
                fn('LOWER', col('userName')),
                userName.toLowerCase()
            ),
            transaction
        })
    },

    async findById(id: User['id'], transaction?: Transaction) {
        return User.findOne({ where: { id }, transaction })
    },

    async findByPublicId(publicId: User['publicId']) {
        return User.findOne({ where: { publicId } })
    },

    async createUser(
        data: CreationAttributes<User>,
        transaction?: Transaction
    ) {
        return User.create(data, { transaction })
    },

    async findVerificationToken(
        token: User["verificationToken"],
        transaction?: Transaction
    ) {
        return User.findOne({
            where: { verificationToken: token },
            transaction
        })
    },

    async findResetPasswordToken(
        token: User["resetPasswordToken"],
        transaction?: Transaction
    ) {
        return User.findOne({
            where: { resetPasswordToken: token },
            transaction
        })
    },

    async findNewEmailToken(
        token: User["newEmailToken"],
        transaction?: Transaction
    ) {
        return User.findOne({
            where: { newEmailToken: token },
            transaction
        })
    },

    async getProfileStatsQuery(id: User['id']): Promise<{ //type bien
        publicationsCount: number
        followersCount: number
        followingCount: number
    } | null> {
        const user = await User.findOne({
            where: { id },
            attributes: ['publicationsCount', 'followersCount', 'followingCount']
        })

        if (!user) return null

        return {
            publicationsCount: user.publicationsCount,
            followersCount: user.followersCount,
            followingCount: user.followingCount
        }
    },

    async searchUsersQuery(ownerId: User["id"], search: string, cursor: number | null, limit: number): Promise<SearchUsersQuery[]> {
        const searchCondition = buildRootUserSearchCondition(search);

        const order: Order = [
            ...buildRootUserSearchOrder(search),
            ["id", "DESC"]
        ];

        const users = await User.findAll({
            where: {
                isAccountActive: true,
                id: { [Op.ne]: ownerId },
                ...searchCondition,
                ...(cursor !== null && {
                    id: {
                        [Op.lt]: cursor
                    }
                })
            },
            limit,
            attributes: [
                "id",
                "publicId",
                "userName",
                "profilePhoto",
                "role",
                [
                    Sequelize.literal(`
                    CASE 
                        WHEN "User"."role" = 'candidate' 
                        THEN "candidate"."name" || ' ' || "candidate"."surname"
                        WHEN "User"."role" = 'company'
                        THEN "company"."name"
                    END
                `),
                    "name"
                ]
            ],
            include: [
                { model: Candidate, as: "candidate", attributes: [], required: false },
                { model: Company, as: "company", attributes: [], required: false }
            ],
            order,
            subQuery: false

        });

        return users.map(user => user.get({ plain: true })) as unknown as SearchUsersQuery[]
    },


    async getTopUserSuggestionsQuery(ownerId: User["id"], limit = 10): Promise<TopUserSuggestionQuery[]> {
        const users = await User.findAll({
            where: {
                isAccountActive: true,
                id: {
                    [Op.ne]: ownerId,
                    [Op.notIn]: Sequelize.literal(`(
                    SELECT f."followedId" FROM "Follow" f WHERE f."followerId" = ${ownerId}
                )`)
                }
            },
            limit,
            attributes: [
                "id",
                "publicId",
                "userName",
                "profilePhoto",
                "role",
                [
                    Sequelize.literal(`
                        CASE 
                            WHEN "User"."role" = 'candidate' 
                            THEN "candidate"."name" || ' ' || "candidate"."surname"
                            WHEN "User"."role" = 'company'
                            THEN "company"."name"
                        END
                        `),
                    "name"
                ],
                [
                    Sequelize.literal(`(
                    SELECT CAST(COUNT(*) AS INTEGER)
                    FROM "Follow" f2
                    WHERE f2."followedId" = "User"."id"
                    AND f2."followerId" IN (
                        SELECT f1."followedId"
                        FROM "Follow" f1
                        WHERE f1."followerId" = ${ownerId}
                    )
                )`),
                    "mutualFollows"
                ],
                [Sequelize.literal(`"candidate"."id"`), "candidateId"],
                [Sequelize.literal(`"company"."id"`), "companyId"],
            ],
            include: [
                { model: Candidate, attributes: [] },
                { model: Company, attributes: [] }
            ],
            order: [
                [Sequelize.literal(`"mutualFollows"`), "DESC"],
                ["id", "DESC"]
            ],
            subQuery: false
        })

        return users.map(user => user.get({ plain: true })) as unknown as TopUserSuggestionQuery[]
    },



}
