import type { NextFunction, Request, Response } from "express"
import { RequestWithUserAndComment, RequestWithUserAndPublication } from "../types/express/request"
import PublicationReaction from "../models/PublicationReaction"
import { reactionRepository } from "../repositories/Reaction.repository"
import CommentReaction from "../models/CommentReaction"

declare global {
    namespace Express {
        interface Request {
            publicationReaction?: PublicationReaction
            commentReaction?: CommentReaction
        }
    }
}

export const validatePublicationReactionExists = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
    const publicationId = req.publication.id
    const userId = req.user.id

    try {
        const publicationReaction = await reactionRepository.findPublicationReaction(userId, publicationId)

        if (publicationReaction) {
            req.publicationReaction = publicationReaction
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateCommentReactionExists = async (req: RequestWithUserAndComment, res: Response, next: NextFunction) => {
    const commentId = req.comment.id
    const userId = req.user.id

    try {
        const commentReaction = await reactionRepository.findCommentReaction(userId, commentId)

        if (commentReaction) {
            req.commentReaction = commentReaction
        }

        next()
    } catch (error) {
        next(error)
    }
}