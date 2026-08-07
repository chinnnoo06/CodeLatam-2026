import type { NextFunction, Request, Response } from "express"

import { RequestWithUser } from "../../types/express/user/user";
import { SuggestionsService } from "../../services/social/Suggestions.service";
import { RequestWithCandidate } from "../../types/express/user/candidate";
import { CursorPaginationQueryParams } from "../../types/common/common.dto";

export class SuggestionsController {

    static getUsersByUniversitySuggestions = async (req: RequestWithCandidate, res: Response, next: NextFunction) => {
        const userId = req.candidate.userId
        const universityId = req.candidate.universityId

        try {
            const candidates = await SuggestionsService.getUsersByUniversitySuggestions(userId, universityId)

            return res.status(200).json(candidates);
        } catch (error) {
            next(error)
        }
    }

    static getUsersByStateSuggestions = async (req: RequestWithCandidate, res: Response, next: NextFunction) => {
        const userId = req.candidate.userId
        const stateId = req.candidate.stateId

        try {
            const candidates = await SuggestionsService.getUsersByStateSuggestions(userId, stateId)

            return res.status(200).json(candidates);
        } catch (error) {
            next(error)
        }
    }

    static getCandidatesSuggestions = async (req: RequestWithUser<{}, {}, {}, CursorPaginationQueryParams>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 12

        try {
            const data = await SuggestionsService.getCandidatesSuggestions(userId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCompaniesSuggestions = async (req: RequestWithUser<{}, {}, {}, CursorPaginationQueryParams>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 12

        try {
            const data = await SuggestionsService.getCompaniesSuggestions(userId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getTopUsersSuggestions = async (req: RequestWithUser, res: Response, next: NextFunction) => {
        const userId = req.user.id

        try {
            const data = await SuggestionsService.getTopUsersSuggestions(userId)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}