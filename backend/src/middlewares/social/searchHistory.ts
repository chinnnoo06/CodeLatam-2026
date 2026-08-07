import type { NextFunction, Request, Response } from "express"

import { UserPayload } from "../../types/user/user.type"

import { userRepository } from "../../repositories/user/User.repository"

import { HttpError } from "../../utils/error"
import SearchHistory from "../../models/social/SearchHistory"
import { searchHistoryRepository } from "../../repositories/social/SeearchHistory.repository"
import { RequestWithUser } from "../../types/express/user/user"

declare global {
    namespace Express {
        interface Request {
            targetResultUser?: UserPayload
            searchHistoryItem?: SearchHistory
        }
    }
}

export const validateTargetResultUserExists = async (req: Request<{ targetResultUserPublicId: string }>, res: Response, next: NextFunction) => {
    const { targetResultUserPublicId } = req.params

    try {
        const targetResultUser = await userRepository.findByPublicId(targetResultUserPublicId)

        if (!targetResultUser) {
            throw new HttpError(404, "El usuario de la acción no existe")
        }

        req.targetResultUser = targetResultUser

        next()
    } catch (error) {
        next(error)
    }
}

export const validateSearchHistoryItemExists = async (req: Request<{ itemId: string }>, res: Response, next: NextFunction) => {
    const { itemId } = req.params

    try {
        const searchHistoryItem = await searchHistoryRepository.findById(+itemId)

        if (searchHistoryItem) {
            req.searchHistoryItem = searchHistoryItem
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateHasAccessToSeachHistoryItem = async (req: RequestWithUser, res: Response, next: NextFunction) => {
    try {
        if (!req.searchHistoryItem) {
            return next() // no existe, nada que validar
        }

        if (req.user.id !== req.searchHistoryItem.userId) {
            throw new HttpError(401, "Acción invalida")
        }

        next()
    } catch (error) {
        next(error)
    }
}