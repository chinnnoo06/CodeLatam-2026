import type { NextFunction, Request, Response } from "express"
import { RequestWithUserAndSocialChat, RequestWithUserAndSocialChatAndMessage, RequestWithUserAndTargetSocialChatUser } from "../../types/express/social/socialChat"
import { SocialChatService } from "../../services/social/SocialChat.service"
import { CursorPaginationQueryParams, MessageDto, SearchQueryParams } from "../../types/common/common.dto"
import { RequestWithUser } from "../../types/express/user/user"

export class SocialChatController {

    static getUnreadCount = async (req: RequestWithUser, res: Response, next: NextFunction) => {
        const userId = req.user.id

        try {
            const data = await SocialChatService.getUnreadCount(userId)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }

    static getChatList = async (req: RequestWithUser<{}, {}, {}, SearchQueryParams>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;

        try {
            const data = await SocialChatService.getChatList(userId, search)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }

    static findOrCreate = async (req: RequestWithUserAndTargetSocialChatUser, res: Response, next: NextFunction) => {
        const userAuthId = req.user.id
        const targetSocialChatUserId = req.targetSocialChatUser.id

        try {
            const { data, created } = await SocialChatService.findOrCreate(userAuthId, targetSocialChatUserId)

            return res.status(created ? 201 : 200).json(data)
        } catch (error) {
            next(error)
        }
    }

    static deleteChat = async (req: RequestWithUserAndSocialChat, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const socialChat = req.socialChat

        try {
            await SocialChatService.deleteChat(socialChat, userId)

            return res.status(200).json({ message: "Chat eliminado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static getChatMessages = async (req: RequestWithUserAndSocialChat<{}, {}, {}, CursorPaginationQueryParams>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const socialChat = req.socialChat
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 20

        try {
            const messages = await SocialChatService.getChatMessages(socialChat, userId, cursor, limit)

            return res.status(200).json(messages);
        } catch (error) {
            next(error)
        }
    }

    static sendMessage = async (req: RequestWithUserAndSocialChat<{}, {}, MessageDto>, res: Response, next: NextFunction) => {
        const socialChatId = req.socialChat.id
        const userId = req.user.id
        const data = req.body

        try {
            await SocialChatService.sendMessage(socialChatId, userId, data)

            return res.status(201).json({ message: "Mensaje enviado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteMessage = async (req: RequestWithUserAndSocialChatAndMessage, res: Response, next: NextFunction) => {
        const socialMessage = req.socialMessage

        try {
            await SocialChatService.deleteMessage(socialMessage)

            return res.status(200).json({ message: "Mensaje eliminado correctamente" });
        } catch (error) {
            next(error)
        }
    }

}