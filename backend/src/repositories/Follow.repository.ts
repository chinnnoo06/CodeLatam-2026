import { CreationAttributes, Op, Order, Sequelize, Transaction } from "sequelize"
import Follow from "../models/Follow"
import User from "../models/User"
import Candidate from "../models/Candidate"
import Company from "../models/Company"
import { FollowQuery, FollowListType } from "../types/follow/follow.type"
import { buildUserSearchCondition } from "../utils/db/buildUserSearchCondition"
import { buildUserSearchOrder } from "../utils/db/buildUserSearchOrder"

export const followRepository = {

    async createFollow(data: CreationAttributes<Follow>, transaction?: Transaction) {
        return Follow.create(data, { transaction })
    },

    async findFollow(followerId: Follow['followerId'], followedId: Follow['followedId']) {
        return Follow.findOne({ where: { followedId, followerId } })
    },

    async getCurrentUserFollowFromList(type: FollowListType, userId: number, currentUserId: User['id']): Promise<FollowQuery | null> {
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
                                THEN "${userAlias}->Candidate"."name" || ' ' || "${userAlias}->Candidate"."surname"
                                WHEN "${userAlias}"."role" = 'company'
                                THEN "${userAlias}->Company"."name"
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

    async getFollowList(type: FollowListType, userId: number, currentUserId: User['id'], limit: number, cursor: number | null, search: string): Promise<FollowQuery[]> {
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
            ["createdAt", "DESC"]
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
                                THEN "${userAlias}->Candidate"."name" || ' ' || "${userAlias}->Candidate"."surname"
                                WHEN "${userAlias}"."role" = 'company'
                                THEN "${userAlias}->Company"."name"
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

    async getFollowStatus(currentUserId: User['id'], userId: User['id']) {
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
}
