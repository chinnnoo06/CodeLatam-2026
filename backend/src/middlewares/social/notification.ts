import { Request, Response, NextFunction } from "express"
import { body } from "express-validator"
import { RequestWithUser } from "../../types/express/user/user"
import { notificationRepository } from "../../repositories/social/Notification.repository"
import { HttpError } from "../../utils/error"
import Notification from "../../models/social/notification/Notification"
import { MiddlewareOptions } from "../../types/common/common.type"

declare global {
    namespace Express {
        interface Request {
            notification?: Notification,
        }
    }
}

const boolField = (field: string) =>
    body(field)
        .exists({ checkNull: true }).withMessage(`${field} es obligatorio`)
        .bail()
        .custom((value) => {
            if (typeof value === 'boolean') return true
            if (value === 'true' || value === 'false') return true
            throw new Error(`${field} debe ser booleano`)
        })
        .bail()
        .toBoolean()

const candidateFields = [
    'emailOnApplicationStatusChange',
    'emailOnNewSocialMessage',
    'emailOnNewApplicationMessage',
    'emailOnNewVacancyFromFollowedCompany',
]

const companyFields = [
    'emailOnNewApplication',
    'emailOnNewSocialMessage',
    'emailOnNewApplicationMessage',
]

export const validateNotificationPreferencesInput = async (req: RequestWithUser, res: Response, next: NextFunction) => {
    const fields = req.user.role === 'candidate' ? candidateFields : companyFields

    for (const field of fields) {
        await boolField(field).run(req)
    }

    next()
}

export const validateNotificationExists = (options: MiddlewareOptions = {}) => {
    return async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const { id } = req.params

        try {
            const notification = await notificationRepository.findById(+id)

            if (!notification && !options.optional) {
                throw new HttpError(404, "La notificación no existe")
            }

            if (notification) {
                req.notification = notification
            }

            next()
        } catch (error) {
            next(error)
        }
    }
}

export const validateHasAccessToNotification = async (req: RequestWithUser, res: Response, next: NextFunction) => {
    try {
        if (!req.notification) {
            return next()
        }

        if (req.user.id !== req.notification.recipientId) {
            throw new HttpError(401, "Acción invalida")
        }

        next()
    } catch (error) {
        next(error)
    }
}