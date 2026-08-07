import db from "../../config/db";
import Comment from "../../models/publication/comment/Comment";
import Publication from "../../models/publication/Publication";
import { commentRepository } from "../../repositories/publication/Comment.repository";
import { reactionRepository } from "../../repositories/publication/Reaction.repository";
import { NotificationService } from "../social/notification/Notification.service";
import { CompositeCursor } from "../../types/common/common.type";
import { CommentDto } from "../../types/publication/comment/comment.dto";
import { HttpError } from "../../utils/error";
import { ParentCommentQuery } from "../../types/publication/comment/comment.type";
import { COMMENT_SCORE_WEIGHTS, PUBLICATION_SCORE_WEIGHTS } from "../../utils/constants";

export class CommentService {

    static createComment = async (userId: Comment['userId'], publication: Publication, data: CommentDto) => {
        const t = await db.transaction()

        try {
            let parentComment: Comment | null = null
            let realParentComment: Comment | null = null

            let parentId: number | null = null
            let replyToId: number | null = null

            if (data.parentId) {
                // comentario al que responde directamente
                parentComment = await commentRepository.findById(data.parentId)

                if (!parentComment) throw new HttpError(404, "El comentario padre no existe")

                parentId = parentComment.parentId ?? parentComment.id
                replyToId = parentComment.id

                // verdadero comentario raíz
                realParentComment = parentComment.parentId
                    ? await commentRepository.findById(parentComment.parentId)
                    : parentComment

                if (!realParentComment) {
                    throw new HttpError(404, "El comentario raíz no existe")
                }
            }

            const comment = await commentRepository.createComment({ userId, publicationId: publication.id, content: data.content, parentId, replyToId }, t)

            if (realParentComment) {
                await realParentComment.increment({ repliesCount: 1, relevanceScore: COMMENT_SCORE_WEIGHTS.REPLY }, { transaction: t })
            }

            await publication.increment({ commentsCount: 1, relevanceScore: PUBLICATION_SCORE_WEIGHTS.COMMENT  }, { transaction: t })

            // comentario raíz → avisa al autor del post; reply → avisa al autor del comentario respondido
            if (!data.parentId) {
                await NotificationService.notifyPublicationComment(userId, publication.userId, comment.id, t)
            } else if (parentComment) {
                await NotificationService.notifyCommentReply(userId, parentComment.userId, comment.id, t)
            }

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static removeComment = async (comment: Comment, publication: Publication) => {
        const t = await db.transaction()

        try {
            if (comment.parentId) {
                const parentComment = await commentRepository.findById(comment.parentId)

                if (!parentComment) throw new HttpError(404, "El comentario padre no existe")

                await parentComment.decrement({ repliesCount: 1, relevanceScore: COMMENT_SCORE_WEIGHTS.REPLY }, { transaction: t })
            }

            await comment.destroy({ transaction: t })

            await publication.decrement({ commentsCount: 1, relevanceScore: PUBLICATION_SCORE_WEIGHTS.COMMENT }, { transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static getParrentsComments = async (userId: Comment['userId'], publicationId: Comment['publicationId'], cursor: CompositeCursor, limit: number) => {
        const myComments = cursor === null
            ? await commentRepository.getCurrentUserParentCommentsQuery(
                userId,
                publicationId
            )
            : []

        const excludedCommentIds = cursor === null ? myComments.map(c => c.id)
            : await commentRepository.getCurrentUserParentCommentIds(userId, publicationId)

        const commentsList = await commentRepository.getParentCommentsQuery(publicationId, excludedCommentIds, limit + 1, cursor)

        const hasMore = commentsList.length > limit

        const slicedComments = commentsList.slice(0, limit)

        const nextCursor: CompositeCursor = hasMore ? {
            id: slicedComments[slicedComments.length - 1].id,
            relevanceScore: slicedComments[slicedComments.length - 1].relevanceScore
        } : null

        const allComments = [...myComments, ...slicedComments]

        const commentIds = allComments.map(c => c.id)

        const likeRecordRelations = await reactionRepository.getCommentReactionRelations(userId, commentIds)

        const likedCommentIds = new Set(
            likeRecordRelations.map(l => l.commentId)
        )

        const mapComment = (comment: ParentCommentQuery) => {
            if (!comment.user) throw new HttpError(500, "El comentario no tiene usuario asociado")

            return {
                ...comment,
                isAuthor: comment.user.id === userId,
                isLiked: likedCommentIds.has(comment.id)
            }
        }

        const mappedMyComments = myComments.map(mapComment)

        const mappedComments = slicedComments.map(mapComment)

        return {
            myComments: mappedMyComments,
            comments: mappedComments,
            hasMore,
            nextCursor
        };
    }

    static getRepliesComments = async (userId: Comment['userId'], commentId: Comment['id'], cursor: number | null, limit: number) => {
        const commentsList = await commentRepository.getRepliesCommentsQuery(commentId, limit + 1, cursor)

        const hasMore = commentsList.length > limit

        const slicedComments = commentsList.slice(0, limit)

        const nextCursor: number | null = hasMore ? slicedComments[slicedComments.length - 1].id : null

        const commentIds = slicedComments.map(c => c.id)

        const likeRecordRelations = await reactionRepository.getCommentReactionRelations(userId, commentIds)

        const likedCommentIds = new Set(
            likeRecordRelations.map(l => l.commentId)
        )

        const mappedComments = slicedComments.map((comment) => {
            if (!comment.user) throw new HttpError(500, "El comentario no tiene usuario asociado")

            return {
                ...comment,
                isAuthor: comment.user.id === userId,
                isLiked: likedCommentIds.has(comment.id)
            }
        })

        return {
            comments: mappedComments,
            hasMore,
            nextCursor
        };
    }
}
