import { CreationAttributes, Op, Order, Sequelize, Transaction } from "sequelize"
import Follow from "../../models/social/Follow"
import User from "../../models/user/User"
import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"
import { FollowQuery, FollowListType } from "../../types/social/follow.type"
import { buildUserSearchCondition } from "../../utils/db/buildUserSearchCondition"
import { buildUserSearchOrder } from "../../utils/db/buildUserSearchOrder"

export const followRepository = {

    async createFollow(data: CreationAttributes<Follow>, transaction?: Transaction) {
        return Follow.create(data, { transaction })
    },

    async findFollow(followerId: Follow['followerId'], followedId: Follow['followedId']) {
        return Follow.findOne({ where: { followedId, followerId } })
    },

    async getFollowerIds(followedId: Follow['followedId'], transaction?: Transaction) {
        const followers = await Follow.findAll({
            where: { followedId },
            attributes: ['followerId'],
            transaction
        })

        return followers.map(follow => follow.followerId)
    },

    async getCurrentUserFollowFromListQuery(type: FollowListType, userId: number, currentUserId: User['id']): Promise<FollowQuery | null> {
        const isFollowers = type === "follower";

        const userAlias = isFollowers ? "follower" : "followed";

        const follow = await Follow.findOne({
            where: isFollowers
                ? {
                    followedId: userId,
                    followerId: currentUserId
                }
                : {
                    followerId: userId,
                    followedId: currentUserId
                },

            attributes: {
                exclude: ["createdAt", "updatedAt"]
            },

            include: [
                {
                    model: User,
                    as: userAlias,

                    attributes: [
                        "id",
                        "publicId",
                        "userName",
                        "profilePhoto",
                        "role",

                        [
                            Sequelize.literal(`
                            CASE 
                                WHEN "${userAlias}"."role" = 'candidate' 
                                THEN "${userAlias}->candidate"."name" || ' ' || "${userAlias}->candidate"."surname"
                                WHEN "${userAlias}"."role" = 'company'
                                THEN "${userAlias}->company"."name"
                            END
                        `),
                            "name"
                        ]
                    ],

                    include: [
                        {
                            model: Candidate,
                            attributes: [],
                            required: false
                        },
                        {
                            model: Company,
                            attributes: [],
                            required: false
                        }
                    ]
                }
            ]
        })

        if (!follow) return null;
        return follow.get({ plain: true }) as unknown as FollowQuery;
    },

    async getFollowListQuery(type: FollowListType, userId: number, currentUserId: User['id'], limit: number, cursor: number | null, search: string): Promise<FollowQuery[]> {
        const isFollowers = type === "follower";

        const userAlias = isFollowers ? "follower" : "followed";
        const whereCondition = isFollowers
            ? { followedId: userId }
            : { followerId: userId };


        const searchCondition = buildUserSearchCondition(search, userAlias);

        const order: Order = [
            ...buildUserSearchOrder(
                search,
                userAlias
            ),
            ["id", "DESC"]
        ];

        const follows = await Follow.findAll({
            where: {
                ...whereCondition,
                ...(searchCondition as any),

                // SOLO excluir current user
                // cuando NO hay search
                ...(!search && {
                    [isFollowers ? "followerId" : "followedId"]: {
                        [Op.ne]: currentUserId
                    }
                }),

                ...(cursor !== null && {
                    id: {
                        [Op.lt]: cursor
                    }
                })
            },
            limit,
            attributes: {
                exclude: ["createdAt", "updatedAt"]
            },
            order,
            include: [
                {
                    model: User,
                    as: userAlias,
                    attributes: [
                        "id",
                        "publicId",
                        "userName",
                        "profilePhoto",
                        "role",
                        [
                            Sequelize.literal(`
                            CASE 
                                WHEN "${userAlias}"."role" = 'candidate' 
                                THEN "${userAlias}->candidate"."name" || ' ' || "${userAlias}->candidate"."surname"
                                WHEN "${userAlias}"."role" = 'company'
                                THEN "${userAlias}->company"."name"
                            END
                        `),
                            "name"
                        ]
                    ],
                    include: [
                        { model: Candidate, attributes: [] },
                        { model: Company, attributes: [] }
                    ]
                }
            ]
        });

        return follows.map(follow => follow.get({ plain: true })) as unknown as FollowQuery[]
    },

    async getFollowersCount(followedId: Follow['followedId']) {
        return Follow.count({
            where: { followedId }
        })
    },

    async getFollowingCount(followerId: Follow['followerId']) {
        return Follow.count({
            where: { followerId }
        })
    },

    async getFollowStatusQuery(currentUserId: User['id'], userId: User['id']) { //type
        const [following, followedBy] = await Promise.all([
            Follow.findOne({
                where: {
                    followerId: currentUserId,
                    followedId: userId
                }
            }),
            Follow.findOne({
                where: {
                    followerId: userId,
                    followedId: currentUserId
                }
            })
        ])

        return {
            isFollowing: !!following,
            isFollowedBy: !!followedBy
        }
    },

    async getFollowRelations(currentUserId: User['id'], userIds: number[]) {
        return Follow.findAll({
            where: {
                followerId: currentUserId,
                followedId: {
                    [Op.in]: userIds
                }
            }
        })
    },

    async getFollowedByRelations(currentUserId: User['id'], userIds: number[]) {
        return Follow.findAll({
            where: {
                followerId: {
                    [Op.in]: userIds
                },
                followedId: currentUserId
            }
        })
    },

    async getMutualFollowsCountRelations(ownerId: User['id'], userIds: number[]) {
        return Follow.findAll({
            where: {
                followedId: { [Op.in]: userIds },
                followerId: {
                    [Op.in]: Sequelize.literal(`(
                    SELECT f."followedId" FROM "Follow" f WHERE f."followerId" = ${ownerId}
                )`)
                }
            },
            attributes: [
                'followedId',
                [Sequelize.literal('CAST(COUNT(*) AS INTEGER)'), 'mutualFollows']
            ],
            group: ['followedId'],
            raw: true
        }) as unknown as { followedId: number; mutualFollows: number }[]
    }
}
