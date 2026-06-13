import type { NextFunction, Request, Response } from "express";

import { CommentService } from "../services/Comment.service";

import { CompositeCursorQuery, CursorPaginationQuery } from "../types/common/common.dto";
import { CompositeCursor } from "../types/common/common.type";
import { CommentDto } from "../types/comment/comment.dto";
import { RequestWithUserAndComment, RequestWithUserAndPublication } from "../types/express/request";

export class CommentController {

    static createComment = async (req: RequestWithUserAndPublication<{}, {}, CommentDto>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const publication = req.publication
        const data = req.body

        try {
            await CommentService.createCommentService(userId, publication, data)

            return res.status(200).json({ message: "Comentario agregado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static removeComment = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const comment = req.comment
        const publication = req.publication

        try {
            if (comment) {
                await CommentService.removeCommentService(comment, publication)
                return res.status(200).json({ message: "Comentario eliminado correctamente" });
            }

            return res.status(200).json({ message: "Ya estaba eliminado este scomentario" });
        } catch (error) {
            next(error)
        }
    }

    static getParrentsComments = async (req: RequestWithUserAndPublication<{}, {}, {}, CompositeCursorQuery>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const publicationId = req.publication.id
        const cursor : CompositeCursor = req.query.cursorId !== undefined && req.query.cursorScore !== undefined ? {
            id: Number(req.query.cursorId),
            relevanceScore: Number(req.query.cursorScore)
        } : null
        const limit = 10

        try {
            const data = await CommentService.getParrentsCommentsService(userId, publicationId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getRepliesComments = async (req: RequestWithUserAndComment<{}, {}, {}, CursorPaginationQuery>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const commentId = req.comment.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 10

        try {
            const data = await CommentService.getRepliesCommentsService(userId, commentId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}