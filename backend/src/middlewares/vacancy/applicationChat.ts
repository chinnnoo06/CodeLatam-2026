import type { NextFunction, Request, Response } from "express"

import { HttpError } from "../../utils/error"

import ApplicationChat from "../../models/vacancy/vacancyApplication/applicationChat/ApplicationChat"
import ApplicationMessage from "../../models/vacancy/vacancyApplication/applicationChat/ApplicationMessage"

import { applicationChatRepository } from "../../repositories/vacancy/ApplicationChat.repository"

import { SimpleStatus } from "../../types/enums/commom.enum"
import { RequestWithUserAndApplicationChat, RequestWithUserAndApplicationChatAndMessage, RequestWithVacancyAndVacancyApplicationAndApplicationChat, RequestWithVacancyApplicationAndApplicationChat } from "../../types/express/vacancy/applicationChat"

declare global {
    namespace Express {
        interface Request {
            applicationChat?: ApplicationChat,
            applicationMessage?: ApplicationMessage
        }
    }
}

export const validateApplicationChatExists = async (req: Request<{ applicationChatId: string }>, res: Response, next: NextFunction) => {
    const { applicationChatId } = req.params

    try {
        const applicationChat = await applicationChatRepository.findById(+applicationChatId)

        if (!applicationChat) {
            throw new HttpError(404, "El chat de la postulación no existe")
        }

        req.applicationChat = applicationChat

        next()
    } catch (error) {
        next(error)
    }
}

export const validateApplicationChatBelongsToApplication = async (req: RequestWithVacancyApplicationAndApplicationChat, res: Response, next: NextFunction) => {
    try {

        if (req.applicationChat.vacancyApplicationId !== req.vacancyApplication.id) {
            throw new HttpError(403, "El chat no pertenece a la postulación")
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateHasAccessToApplicationChat = async (req: RequestWithVacancyAndVacancyApplicationAndApplicationChat, res: Response, next: NextFunction) => {
    try {
        if (req.company) {
            if (req.company.id !== req.vacancy.companyId) {
                throw new HttpError(401, "Acción inválida");
            }
        }

        if (req.candidate) {
            if (req.candidate.id !== req.vacancyApplication.candidateId) {
                throw new HttpError(401, "Acción inválida");
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateApplicationMessageExists = async (req: Request<{ messageId: string }>, res: Response, next: NextFunction) => {
    const { messageId } = req.params

    try {
        const message = await applicationChatRepository.findMessageById(+messageId)

        if (!message) {
            throw new HttpError(404, "El mensaje no existe")
        }

        req.applicationMessage = message

        next()
    } catch (error) {
        next(error)
    }
}

export const validateApplicationMessageBelongsToApplicationChat = async (req: RequestWithUserAndApplicationChatAndMessage, res: Response, next: NextFunction) => {
    try {
        if (req.applicationMessage.applicationChatId !== req.applicationChat.id) {
            throw new HttpError(403, "El mensaje no pertenece al chat")
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateHasAccessToApplicationMessage = async (req: RequestWithUserAndApplicationChatAndMessage, res: Response, next: NextFunction) => {
    try {
        if (req.user.id !== req.applicationMessage.senderId) {
            throw new HttpError(401, "Acción invalida")
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateApplicationChatIsActive = async (req: RequestWithUserAndApplicationChat, res: Response, next: NextFunction) => {
    try {
        if (req.applicationChat.status !== SimpleStatus.ACTIVE) {
            throw new HttpError(403, "Este chat no permite enviar o eliminar mensajes")
        }

        next()
    } catch (error) {
        next(error)
    }
}