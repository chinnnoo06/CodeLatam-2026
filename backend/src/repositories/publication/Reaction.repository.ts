import { CreationAttributes, Op, Order, Sequelize, Transaction } from "sequelize"
import PublicationReaction from "../../models/publication/PublicationReaction"
import CommentReaction from "../../models/publication/comment/CommentReaction"
import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"
import User from "../../models/user/User"
import { buildUserSearchCondition } from "../../utils/db/buildUserSearchCondition"
import { buildUserSearchOrder } from "../../utils/db/buildUserSearchOrder"
import { PublicationReactionQuery } from "../../types/publication/reaction.type"

export const reactionRepository = {

    async createPublicationReaction(data: CreationAttributes<PublicationReaction>, transaction?: Transaction) {
        return PublicationReaction.create(data, { transaction })
    },

    async findPublicationReaction(userId: PublicationReaction['userId'], publicationId: PublicationReaction['publicationId']) {
        return PublicationReaction.findOne({ where: { userId, publicationId } })
    },

    async createCommentReaction(data: CreationAttributes<CommentReaction>, transaction?: Transaction) {
        return CommentReaction.create(data, { transaction })
    },

    async findCommentReaction(userId: CommentReaction['userId'], commentId: CommentReaction['commentId']) {
        return CommentReaction.findOne({ where: { userId, commentId } })
    },

    async getCurrentUserReactionFromPublicationQuery(userId: PublicationReaction['userId'], publicationId: PublicationReaction['publicationId']): Promise<PublicationReactionQuery | null> {
        const userAlias = "user";

        const reaction = await PublicationReaction.findOne({
            where: {
                publicationId,
                userId
            },

            attributes: ["id", "publicationId"],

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

        if (!reaction) return null;

        return reaction.get({ plain: true }) as unknown as PublicationReactionQuery;
    },

    async getReactionsFromPublicationQuery(currentUserId: PublicationReaction['userId'], publicationId: PublicationReaction['publicationId'], limit: number, cursor: number | null, search: string): Promise<PublicationReactionQuery[]> {
        const userAlias = "user";

        const searchCondition = buildUserSearchCondition(search, userAlias);

        const order: Order = [
            ...buildUserSearchOrder(
                search,
                userAlias
            ),
            ["id", "DESC"]
        ];

        const reactions = await PublicationReaction.findAll({
            where: {
                publicationId,
                ...(searchCondition as any),

                // SOLO excluir current user
                // cuando NO hay search
                ...(!search && {
                    userId: {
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
            attributes: [
                "id",
                "publicationId"
            ],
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

        return reactions.map(reaction => reaction.get({ plain: true })) as unknown as PublicationReactionQuery[]
    },

    async getCommentReactionRelations(userId: CommentReaction['userId'], commentIds: number[]) {
        return CommentReaction.findAll({
            where: {
                userId,
                commentId: { [Op.in]: commentIds }
            }
        })
    },

    async getPublicationReactionsRelations(currentUserId: User['id'], publicationsIds: number[]) {
        return PublicationReaction.findAll({
            where: {
                userId: currentUserId,
                publicationId: { [Op.in]: publicationsIds }
            }
        })
    }
}
