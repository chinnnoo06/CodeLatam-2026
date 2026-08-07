import type { NextFunction, Request, Response } from "express"

import { ReactionService } from "../../services/publication/Reaction.service";

import { CursorPaginationQWithSearchQueryParams } from "../../types/common/common.dto";
import { RequestWithUserAndPublication } from "../../types/express/publication/publication";
import { RequestWithUserAndComment } from "../../types/express/publication/comment";

export class ReactionController {

    static getReactionsFromPublication = async (req: RequestWithUserAndPublication<{}, {}, {}, CursorPaginationQWithSearchQueryParams>, res: Response, next: NextFunction) => {
        const currentUserId = req.user.id
        const publicationId = req.publication.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 20
        const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;

        try {
            const data = await ReactionService.getReactionsFromPublication(currentUserId, publicationId, cursor, limit, search)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static addReactionToPublication = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const publication = req.publication

        try {
            if (!req.publicationReaction) {
                await ReactionService.addReactionToPublication(userId, publication)
                return res.status(201).json({ message: "Reacción agregada correctamente" });
            }

            return res.status(200).json({ message: "Ya había una reacción a esta publicación" });
        } catch (error) {
            next(error)
        }
    }

    static removeReactionFromPublication = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const publicationReaction = req.publicationReaction
        const publication = req.publication

        try {
            if (publicationReaction) {
                await ReactionService.removeReactionFromPublication(publicationReaction, publication)
                return res.status(200).json({ message: "Reacción eliminada correctamente" });
            }

            return res.status(200).json({ message: "Ya no había una reacción en esta publicación" });
        } catch (error) {
            next(error)
        }
    }

    static addReactionToComment = async (req: RequestWithUserAndComment, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const comment = req.comment

        try {
            if (!req.commentReaction) {
                await ReactionService.addReactionToComment(userId, comment)
                return res.status(201).json({ message: "Reacción agregada correctamente" });
            }

            return res.status(200).json({ message: "Ya había una reacción a este comentario" });
        } catch (error) {
            next(error)
        }
    }

    static removeReactionFromComment = async (req: RequestWithUserAndComment, res: Response, next: NextFunction) => {
        const comment = req.comment
        const commentReaction = req.commentReaction

        try {
            if (commentReaction) {
                await ReactionService.removeReactionFromComment(comment, commentReaction)
                return res.status(200).json({ message: "Reacción eliminada correctamente" });
            }

            return res.status(200).json({ message: "Ya no había una reacción en este comentario" });
        } catch (error) {
            next(error)
        }
    }

}