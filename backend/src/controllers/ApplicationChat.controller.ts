import type { NextFunction, Request, Response } from "express"
import { RequestWithUserAndApplicationChat, RequestWithUserAndApplicationChatAndMessage, RequestWithUserAndVacancy, RequestWithUserAndVacancyApplication } from "../types/express/request";
import { ApplicationChatService } from "../services/ApplicationChat.service";
import { CursorPaginationQuery, UpdateSimpleStatusDto } from "../types/common/common.dto";
import { MessageDto } from "../types/chat/chat.dto";
import { GetChatsUnreadStatusDto } from "../types/vacancy/vacancyApplication/vacancyApplication.dto";

export class ApplicationChatController {

    static getChatPreview = async (req: RequestWithUserAndVacancyApplication, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const application = req.vacancyApplication
       
        try {
            const data = await ApplicationChatService.getChatPreviewService(application, userId)

            return res.status(201).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getChatPreviews = async (req: RequestWithUserAndVacancy<{}, {}, GetChatsUnreadStatusDto>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const vacancyId = req.vacancy.id
        const applicationIds = req.body.applicationIds

        try {
            const data = await ApplicationChatService.getChatPreviewsService(vacancyId, userId, applicationIds)

            return res.status(201).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getApplicationChatMessages = async (req: RequestWithUserAndApplicationChat<{}, {}, {}, CursorPaginationQuery>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const applicationChatId = req.applicationChat.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 20

        try {
            const messages = await ApplicationChatService.getApplicationChatMessagesService(applicationChatId, userId, cursor, limit)

            return res.status(201).json(messages);
        } catch (error) {
            next(error)
        }
    }

    static handleChatStatus = async (req: RequestWithUserAndApplicationChat<{}, {}, UpdateSimpleStatusDto>, res: Response, next: NextFunction) => {
        const applicationChat = req.applicationChat
        const data = req.body

        try {
            if (applicationChat.status === data.status) {
                return res.status(200).json({
                    message: `El chat ya se encuentra ${data.status === 'active' ? 'activo' : 'inactivo'}`
                })
            }

            await ApplicationChatService.handleChatStatusService(applicationChat, data)

            return res.status(201).json({ message: "Estatús del chat actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static sendMessage = async (req: RequestWithUserAndApplicationChat<{}, {}, MessageDto>, res: Response, next: NextFunction) => {
        const applicationChatId = req.applicationChat.id
        const userId = req.user.id
        const data = req.body

        try {
            await ApplicationChatService.sendMessageService(applicationChatId, userId, data)

            return res.status(201).json({ message: "Mensaje enviado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteMessage = async (req: RequestWithUserAndApplicationChatAndMessage, res: Response, next: NextFunction) => {
        const applicationMessage = req.applicationMessage

        try {
            await ApplicationChatService.deleteMessageService(applicationMessage)

            return res.status(201).json({ message: "Mensaje eliminado correctamente" });
        } catch (error) {
            next(error)
        }
    }
}