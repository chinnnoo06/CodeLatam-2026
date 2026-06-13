import type { NextFunction, Request, Response } from "express"
import { HttpError } from "../utils/error"
import { RequestWithUserAndPublication, RequestWithUserAndPublicationAndComment } from "../types/express/request"
import Comment from "../models/Comment"
import { commentRepository } from "../repositories/Comment.repository"
import { CommentDto } from "../types/comment/comment.dto"

declare global {
    namespace Express {
        interface Request {
            comment?: Comment,
        }
    }
}

export const validateParentCommentExists = async (req: Request<{}, {}, CommentDto>, res: Response, next: NextFunction) => {
    const { parentId } = req.body

    try {
        if (parentId) {
            const parentComment = await commentRepository.findById(parentId)

            if (!parentComment) {
                throw new HttpError(404, "El comentario padre no existe")
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}

type Options = {
    optional?: boolean
}

export const validateCommentExists = (options: Options = {}) => {
    return async (
        req: RequestWithUserAndPublication<{ commentId: string }>,
        res: Response,
        next: NextFunction
    ) => {
        const { commentId } = req.params

        try {
            const comment = await commentRepository.findById(+commentId)

            if (!comment && !options.optional) {
                throw new HttpError(404, "El comentario no existe")
            }

            if (comment && comment.publicationId !== req.publication.id) {
                throw new HttpError(403, "El comentario no pertenece a esta publicación")
            }

            if (comment) {
                req.comment = comment
            }

            next()
        } catch (error) {
            next(error)
        }
    }
}

export const validateHasAccessToComment = async (req: RequestWithUserAndPublicationAndComment, res: Response, next: NextFunction) => {
    try {
        if (req.user.id !== req.comment.userId && req.user.id !== req.publication.userId) {
            throw new HttpError(401, "Acción invalida")
        }

        next()
    } catch (error) {
        next(error)
    }
}