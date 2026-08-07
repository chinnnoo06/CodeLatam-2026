import db from "../../config/db";
import Comment from "../../models/publication/comment/Comment";
import CommentReaction from "../../models/publication/comment/CommentReaction";
import Publication from "../../models/publication/Publication";
import PublicationReaction from "../../models/publication/PublicationReaction";
import { followRepository } from "../../repositories/social/Follow.repository";
import { reactionRepository } from "../../repositories/publication/Reaction.repository";
import { NotificationService } from "../social/notification/Notification.service";
import { HttpError } from "../../utils/error";
import { COMMENT_SCORE_WEIGHTS, PUBLICATION_SCORE_WEIGHTS } from "../../utils/constants";

export class ReactionService {

    static getReactionsFromPublication = async (currentUserId: PublicationReaction['userId'], publicationId: PublicationReaction['publicationId'], cursor: number | null, limit: number, search?: string) => {
        const normalizedSearch = search?.trim() || "";

        const currentUserReactionRecord = !normalizedSearch && cursor === null
            ? await reactionRepository.getCurrentUserReactionFromPublicationQuery(currentUserId, publicationId)
            : null

        const currentUserReaction = currentUserReactionRecord
            ? {
                ...currentUserReactionRecord,

                user: {
                    ...currentUserReactionRecord.user,

                    followStatus: {
                        isFollowing: false,
                        isFollowedBy: false
                    }
                }
            }
            : null

        const reactionsList = await reactionRepository.getReactionsFromPublicationQuery(
            currentUserId,
            publicationId,
            limit + 1,
            cursor,
            normalizedSearch
        )

        const hasMore = reactionsList.length > limit

        const slicedReactions = reactionsList.slice(0, limit)

        const nextCursor: number | null = hasMore
            ? slicedReactions[slicedReactions.length - 1].id
            : null

        const userIds = slicedReactions.map(reaction => reaction.user!.id)

        const [followingRelations, followedByRelations] = await Promise.all([
            followRepository.getFollowRelations(currentUserId, userIds),
            followRepository.getFollowedByRelations(currentUserId, userIds)
        ])

        const followingSet = new Set(
            followingRelations.map(r => r.followedId)
        )

        const followedBySet = new Set(
            followedByRelations.map(r => r.followerId)
        )

        const mappedReactions = slicedReactions.map(reaction => {
            if (!reaction.user) throw new HttpError(500, "No hay usuario asociado")

            const user = reaction.user

            return {
                ...reaction,

                user: {
                    ...user,

                    followStatus: {
                        isFollowing: followingSet.has(user.id),
                        isFollowedBy: followedBySet.has(user.id)
                    }
                }
            }
        })

        return {
            myReaction: currentUserReaction,
            reactions: mappedReactions,
            hasMore,
            nextCursor
        };
    }

    static addReactionToPublication = async (userId: PublicationReaction['userId'], publication: Publication) => {
        const t = await db.transaction()

        try {
            await reactionRepository.createPublicationReaction({ userId, publicationId: publication.id }, t)

            await publication.increment({ reactionsCount: 1, relevanceScore: PUBLICATION_SCORE_WEIGHTS.REACTION }, { transaction: t })

            await NotificationService.notifyPublicationReaction(userId, publication, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static removeReactionFromPublication = async (publicationReaction: PublicationReaction, publication: Publication) => {
        const t = await db.transaction()

        try {
            await publicationReaction.destroy({ transaction: t })

            await publication.decrement({ reactionsCount: 1, relevanceScore: PUBLICATION_SCORE_WEIGHTS.REACTION }, { transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static addReactionToComment = async (userId: CommentReaction['userId'], comment: Comment) => {
        const t = await db.transaction()

        try {
            await reactionRepository.createCommentReaction({ userId, commentId: comment.id }, t)

            await comment.increment({ reactionsCount: 1, relevanceScore: COMMENT_SCORE_WEIGHTS.REACTION }, { transaction: t })

            await NotificationService.notifyCommentReaction(userId, comment, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static removeReactionFromComment = async (comment: Comment, commentReaction: CommentReaction) => {
        const t = await db.transaction()

        try {
            await commentReaction.destroy({ transaction: t })

            await comment.decrement({ reactionsCount: 1, relevanceScore: COMMENT_SCORE_WEIGHTS.REACTION }, { transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }
}
