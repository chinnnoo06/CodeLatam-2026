import { CreationAttributes, Op, Sequelize, Transaction } from "sequelize"
import Comment from "../../models/publication/comment/Comment"
import User from "../../models/user/User"
import { CompositeCursor } from "../../types/common/common.type"
import { ParentCommentQuery, ReplyCommentQuery } from "../../types/publication/comment/comment.type"

export const commentRepository = {

    async createComment(data: CreationAttributes<Comment>, transaction?: Transaction) {
        return Comment.create(data, { transaction })
    },

    async findById(id: Comment['id']) {
        return Comment.findOne({ where: { id } })
    },

    async getCurrentUserParentCommentIds(userId: Comment['userId'], publicationId: Comment['publicationId']): Promise<number[]> {
        const comments = await Comment.findAll({
            where: {
                publicationId,
                parentId: null,
                userId
            },
            limit: 5,
            order: [
                ["relevanceScore", "DESC"],
                ["id", "DESC"]
            ],
            attributes: ["id"],
            raw: true
        })

        return comments.map(c => c.id as number)
    },

    async getCurrentUserParentCommentsQuery(userId: Comment['userId'], publicationId: Comment['publicationId']): Promise<ParentCommentQuery[]> {
        const comments = await Comment.findAll({
            where: {
                publicationId,
                parentId: null,
                userId
            },
            limit: 5,
            order: [
                ["relevanceScore", "DESC"],
                ["id", "DESC"]
            ],
            attributes: ["id", "content", "reactionsCount", "repliesCount", "relevanceScore", "createdAt"],
            include: [
                {
                    model: User,
                    attributes: [
                        "id",
                        "publicId",
                        "userName",
                        "profilePhoto",
                        "role"
                    ]
                }
            ]
        })

        return comments.map(comment => comment.get({ plain: true })) as unknown as ParentCommentQuery[]
    },

    async getParentCommentsQuery(publicationId: Comment['publicationId'], excludedCommentIds: number[], limit: number, cursor: CompositeCursor): Promise<ParentCommentQuery[]> {
        const comments = await Comment.findAll({

            where: {
                publicationId,
                parentId: null,

                ...(excludedCommentIds.length > 0 && {
                    id: {
                        [Op.notIn]: excludedCommentIds
                    }
                }),

                ...(cursor !== null && {
                    [Op.or]: [
                        {
                            relevanceScore: {
                                [Op.lt]: cursor.relevanceScore
                            }
                        },

                        {
                            relevanceScore: cursor.relevanceScore,

                            id: {
                                [Op.lt]: cursor.id
                            }
                        }
                    ]
                })
            },
            limit,
            order: [
                ["relevanceScore", "DESC"],
                ["id", "DESC"]
            ],
            attributes: ["id", "content", "reactionsCount", "repliesCount", "relevanceScore", "createdAt"],
            include: [
                {
                    model: User,
                    attributes: [
                        "id",
                        "publicId",
                        "userName",
                        "profilePhoto",
                        "role"
                    ]
                }
            ]
        })

        return comments.map(comment => comment.get({ plain: true })) as unknown as ParentCommentQuery[]
    },

    async getRepliesCommentsQuery(commentId: Comment['id'], limit: number, cursor: number | null): Promise<ReplyCommentQuery[]> {
        const comments = await Comment.findAll({
            where: {
                parentId: commentId,
                ...(cursor !== null && {
                    id: {
                        [Op.gt]: cursor
                    }
                })
            },
            limit,
            order: [["id", "ASC"]],
            attributes: ["id", "content", "parentId", "reactionsCount", "createdAt"],
            include: [
                {
                    model: User,
                    attributes: [
                        "id",
                        "publicId",
                        "userName",
                        "profilePhoto",
                        "role"
                    ]
                },
                {
                    model: Comment,
                    as: "replyTo",
                    attributes: ["id"],
                    include: [
                        {
                            model: User,
                            attributes: ["id", "publicId", "userName"]
                        }
                    ]
                }
            ]
        });

        return comments.map(comment => comment.get({ plain: true })) as unknown as ReplyCommentQuery[]
    }

}
