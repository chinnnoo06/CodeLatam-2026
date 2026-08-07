import Notification from "../../../models/social/notification/Notification"
import { notificationRepository } from "../../../repositories/social/Notification.repository"
import { socialChatRepository } from "../../../repositories/social/SocialChat.repository"
import { applicationChatRepository } from "../../../repositories/vacancy/ApplicationChat.repository"
import { NotificationEmails } from "../../../emails/NotificationEmails"
import { EmailStatus, NotificationType } from "../../../types/enums/notification.enum"
import { UserRole } from "../../../types/enums/user.enum"
import { NOTIFICATION_EMAIL_BATCH_SIZE, NOTIFICATION_EMAIL_GRACE_MS, NOTIFICATION_EMAIL_MAX_RETRIES } from "../../../utils/constants"

export class NotificationEmailService {

    // Toma un lote de notis pendientes (ráfaga ya calmada) y las procesa una por una (secuencial).
    static run = async () => {
        const before = new Date(Date.now() - NOTIFICATION_EMAIL_GRACE_MS)

        const pending = await notificationRepository.getPendingEmailNotifications(before, NOTIFICATION_EMAIL_BATCH_SIZE)

        for (const notification of pending) {
            await this.processOne(notification)
        }

        return pending.length
    }

    private static processOne = async (notification: Notification) => {
        try {
            // 1) ¿ya lo vio? (isRead, o para mensajes que ya no queden sin leer) → resolver sin enviar
            if (await this.alreadySeen(notification)) {
                await notificationRepository.markNotificationEmailSent(notification.id)
                return
            }

            // 2) ¿preferencia de email apagada? → resolver sin enviar
            if (!(await this.isEmailEnabled(notification))) {
                await notificationRepository.markNotificationEmailSent(notification.id)
                return
            }

            // 3) enviar → marcar enviado (enviar-luego-marcar)
            await NotificationEmails.sendNotificationEmail({
                email: notification.recipient!.email,
                recipientName: notification.recipient!.userName,
                actorName: notification.actor?.userName ?? "Alguien",
                type: notification.type
            })

            await notificationRepository.markNotificationEmailSent(notification.id)
        } catch (error) {
            // fallo de envío → reintentar hasta el tope, luego rendirse
            const retryCount = notification.retryCount + 1
            const emailStatus = retryCount >= NOTIFICATION_EMAIL_MAX_RETRIES ? EmailStatus.FAILED : EmailStatus.PENDING

            await notificationRepository.markNotificationEmailFailed(notification.id, retryCount, emailStatus)

            console.error(`Error enviando email de notificación ${notification.id}`, error)
        }
    }

    // "Ya lo vio" = el correo sobra. Se mide distinto según el tipo.
    private static alreadySeen = async (notification: Notification): Promise<boolean> => {
        // Marcó la noti como leída en el feed → aplica a TODOS los tipos.
        if (notification.isRead) return true

        // Para mensajes, además, si ya abrió el chat (no quedan mensajes sin leer) tampoco se manda.
        if (notification.type === NotificationType.NEW_SOCIAL_MESSAGE) {
            const unread = await socialChatRepository.countUnreadMessagesForUser(notification.socialChatId!, notification.recipientId)
            return unread === 0
        }

        if (notification.type === NotificationType.NEW_APPLICATION_MESSAGE) {
            const unread = await applicationChatRepository.countUnreadMessagesByApplicationForUser(notification.vacancyApplicationId!, notification.recipientId)
            return unread === 0
        }

        return false
    }

    // Lee el flag de preferencia según el rol del destinatario. Sin registro (cuentas viejas) → activado (default true).
    private static isEmailEnabled = async (notification: Notification): Promise<boolean> => {
        const { type } = notification
        const role = notification.recipient!.role

        if (role === UserRole.CANDIDATE) {
            const pref = await notificationRepository.getCandidateEmailPreferenceByUserId(notification.recipientId)

            if (!pref) return true

            switch (type) {
                case NotificationType.APPLICATION_STATUS_CHANGED: return pref.emailOnApplicationStatusChange
                case NotificationType.NEW_SOCIAL_MESSAGE: return pref.emailOnNewSocialMessage
                case NotificationType.NEW_APPLICATION_MESSAGE: return pref.emailOnNewApplicationMessage
                case NotificationType.NEW_VACANCY: return pref.emailOnNewVacancyFromFollowedCompany
                default: return true
            }
        }

        if (role === UserRole.COMPANY) {
            const pref = await notificationRepository.getCompanyEmailPreferenceByUserId(notification.recipientId)

            if (!pref) return true

            switch (type) {
                case NotificationType.NEW_APPLICATION: return pref.emailOnNewApplication
                case NotificationType.NEW_SOCIAL_MESSAGE: return pref.emailOnNewSocialMessage
                case NotificationType.NEW_APPLICATION_MESSAGE: return pref.emailOnNewApplicationMessage
                default: return true
            }
        }

        return true
    }
}
