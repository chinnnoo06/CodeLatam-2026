import type { NextFunction, Request, Response } from "express"
import { RequestWithCandidate } from "../../types/express/user/candidate"
import { RequestWithCompany } from "../../types/express/user/company"
import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"
import { NotificationService } from "../../services/social/notification/Notification.service"
import { GetNotificationsQueryParams, UpdateNotificationPreferencesDto } from "../../types/social/notification/notification.dto"
import { RequestWithNotification } from "../../types/express/social/notification"
import { RequestWithUser } from "../../types/express/user/user"

export class NotificationController {

    static getNotifications = async (req: RequestWithUser<{}, {}, {}, GetNotificationsQueryParams>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const unreadOnly = req.query.unread === 'true'
        const limit = 20

        try {
            const data = await NotificationService.getNotifications(userId, cursor, limit, unreadOnly)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }

    static getUnreadNotificationsCount = async (req: RequestWithUser, res: Response, next: NextFunction) => {
        const userId = req.user.id

        try {
            const data = await NotificationService.getUnreadNotificationsCount(userId)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }

    static updateNotificationPreferences = async (
        req: RequestWithCandidate<{}, {}, UpdateNotificationPreferencesDto> | RequestWithCompany<{}, {}, UpdateNotificationPreferencesDto>,
        res: Response,
        next: NextFunction
    ) => {
        let candidateId: Candidate['id'] | null = null
        let companyId: Company['id'] | null = null
        const data = req.body

        try {
            if (req.candidate) candidateId = req.candidate.id

            if (req.company) companyId = req.company.id

            await NotificationService.updateNotificationPreferences(candidateId, companyId, data)

            return res.status(200).json({ message: "Preferencias de notificaciones actualizadas correctamente" })
        } catch (error) {
            next(error)
        }
    }

    static getNotificationPreferences = async (req: RequestWithCandidate | RequestWithCompany, res: Response, next: NextFunction) => {
        let candidateId: Candidate['id'] | null = null
        let companyId: Company['id'] | null = null

        try {
            if (req.candidate) candidateId = req.candidate.id

            if (req.company) companyId = req.company.id

            const data = await NotificationService.getNotificationPreferences(candidateId, companyId)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }

    static markAllNotificationsAsRead = async (req: RequestWithUser, res: Response, next: NextFunction) => {
        const userId = req.user.id

        try {
            await NotificationService.markAllNotificationsAsRead(userId)

            return res.status(200).json({ message: "Notificaciones marcadas como leidas correctamente" })
        } catch (error) {
            next(error)
        }
    }

    static deleteNotification = async (req: Request, res: Response, next: NextFunction) => {
        const notification = req.notification

        try {
            if (notification) {
                await NotificationService.deleteNotification(notification)

                return res.status(200).json({ message: "Notificación eliminada correctamente" })
            }

            return res.status(200).json({ message: "Ya estaba eliminada esta notificación" })
        } catch (error) {
            next(error)
        }
    }

    static markNotificationAsRead = async (req: RequestWithNotification, res: Response, next: NextFunction) => {
        const notification = req.notification

        try {
            if (!notification.isRead) {
                await NotificationService.markNotificationAsRead(notification)

                return res.status(200).json({ message: "Notificación marcada como leida correctamente" })
            }

            return res.status(200).json({ message: "Ya estaba leida esta notificación" })

        } catch (error) {
            next(error)
        }
    }
}
