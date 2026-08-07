import type { NextFunction, Request, Response } from "express"
import { ApplicationChatService } from "../../services/vacancy/ApplicationChat.service";

import { CursorPaginationQueryParams, UpdateSimpleStatusDto } from "../../types/common/common.dto";
import { MessageDto } from "../../types/common/common.dto";
import { RequestWithUserAndVacancyApplication } from "../../types/express/vacancy/vacancyApplication";
import { RequestWithUserAndVacancy } from "../../types/express/vacancy/vacancy";
import { RequestWithUserAndApplicationChat, RequestWithUserAndApplicationChatAndMessage, RequestWithUserAndVacancyAndVacancyApplicationAndApplicationChat } from "../../types/express/vacancy/applicationChat";
import { GetChatsUnreadStatusDto } from "../../types/vacancy/vacancyApplication/applicationChat/applicationChat.dto";

export class ApplicationChatController {

    static getChatPreview = async (req: RequestWithUserAndVacancyApplication, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const application = req.vacancyApplication
       
        try {
            const data = await ApplicationChatService.getChatPreview(application, userId)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getChatPreviews = async (req: RequestWithUserAndVacancy<{}, {}, GetChatsUnreadStatusDto>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const vacancyId = req.vacancy.id
        const applicationIds = req.body.applicationIds

        try {
            const data = await ApplicationChatService.getChatPreviews(vacancyId, userId, applicationIds)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getChatMessages = async (req: RequestWithUserAndApplicationChat<{}, {}, {}, CursorPaginationQueryParams>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const applicationChatId = req.applicationChat.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 20

        try {
            const messages = await ApplicationChatService.getChatMessages(applicationChatId, userId, cursor, limit)

            return res.status(200).json(messages);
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

            await ApplicationChatService.handleChatStatus(applicationChat, data)

            return res.status(200).json({ message: "Estatús del chat actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static sendMessage = async (req: RequestWithUserAndVacancyAndVacancyApplicationAndApplicationChat<{}, {}, MessageDto>, res: Response, next: NextFunction) => {
        const applicationChat = req.applicationChat
        const vacancy = req.vacancy
        const vacancyApplication = req.vacancyApplication
        const userId = req.user.id
        const role = req.user.role
        const data = req.body

        try {
            await ApplicationChatService.sendMessage(applicationChat, vacancy, vacancyApplication, userId, role, data)

            return res.status(201).json({ message: "Mensaje enviado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteMessage = async (req: RequestWithUserAndApplicationChatAndMessage, res: Response, next: NextFunction) => {
        const applicationMessage = req.applicationMessage

        try {
            await ApplicationChatService.deleteMessage(applicationMessage)

            return res.status(200).json({ message: "Mensaje eliminado correctamente" });
        } catch (error) {
            next(error)
        }
    }
}