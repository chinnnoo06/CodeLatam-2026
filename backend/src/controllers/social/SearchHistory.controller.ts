import type { NextFunction, Request, Response } from "express"

import { RequestWithUser } from "../../types/express/user/user";
import { RequestWithUserAndTargetResultUser } from "../../types/express/social/searchHistory";
import { SearchHistoryService } from "../../services/social/SearchHistory.service";

export class SearchHistoryController {

    static getSearchHistory = async (req: RequestWithUser, res: Response, next: NextFunction) => {
        const userId = req.user.id

        try {
            const data = await SearchHistoryService.getSearchHistory(userId);

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static addToSearchHistory = async (req: RequestWithUserAndTargetResultUser, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const targetResultUserId = req.targetResultUser.id

        try {
            await SearchHistoryService.addToSearchHistory(userId, targetResultUserId);

            return res.status(201).json({ message: "Usuario agregado al historial correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static removeFromSearchHistory = async (req: Request, res: Response, next: NextFunction) => {
        const searchHistoryItem = req.searchHistoryItem

        try {
            if (searchHistoryItem) {
                await SearchHistoryService.removeFromSearchHistory(searchHistoryItem);

                return res.status(200).json({ message: "Usuario eliminado del historial correctamente" });

            }

            return res.status(200).json({ message: "Ya estaba eliminado el usuario del historial" });
        } catch (error) {
            next(error)
        }
    }

}
