import { Transaction } from "sequelize";
import Candidate from "../../../models/user/candidate/Candidate";
import Company from "../../../models/user/Company";
import Publication from "../../../models/publication/Publication";
import Comment from "../../../models/publication/comment/Comment";
import User from "../../../models/user/User";
import { followRepository } from "../../../repositories/social/Follow.repository";
import { notificationRepository } from "../../../repositories/social/Notification.repository";
import { UpdateCandidateNotificationPreferencesDto, UpdateCompanyNotificationPreferencesDto, UpdateNotificationPreferencesDto } from "../../../types/social/notification/notification.dto";
import { NotificationType, EmailStatus } from "../../../types/enums/notification.enum";
import { NOTIFICATION_DEDUP_WINDOW_MS } from "../../../utils/constants";
import { HttpError } from "../../../utils/error";
import Vacancy from "../../../models/vacancy/Vacancy";
import VacancyApplication from "../../../models/vacancy/vacancyApplication/VacancyApplication";
import SocialChat from "../../../models/social/socialChat/SocialChat";
import Notification from "../../../models/social/notification/Notification";
import { UserPayload } from "../../../types/user/user.type";

export class NotificationService {

    static notifyFollowersOnNewPublication = async (actorId: User['id'], publicationId: Publication['id'], transaction: Transaction) => {
        const followerIds = await followRepository.getFollowerIds(actorId, transaction)

        if (followerIds.length === 0) return

        const rows = followerIds.map(followerId => ({
            recipientId: followerId,
            actorId,
            type: NotificationType.NEW_PUBLICATION,
            publicationId
        }))

        await notificationRepository.createNotificationsBulk(rows, transaction)
    }

    static notifyPublicationReaction = async (actorId: User['id'], publication: Publication, transaction: Transaction) => {
        // no notificar si el usuario reacciona a su propia publicación
        if (publication.userId === actorId) return

        // dedup: si ya se notificó esta misma reacción hace poco (toggle react/unreact), no repetir
        const since = new Date(Date.now() - NOTIFICATION_DEDUP_WINDOW_MS)

        const recent = await notificationRepository.findRecentNotification({
            recipientId: publication.userId,
            actorId,
            type: NotificationType.PUBLICATION_REACTION,
            publicationId: publication.id
        }, since, transaction)

        if (recent) return

        await notificationRepository.createNotification({
            recipientId: publication.userId,
            actorId,
            type: NotificationType.PUBLICATION_REACTION,
            publicationId: publication.id
        }, transaction)
    }

    static notifyPublicationComment = async (actorId: User['id'], publicationUserId: Publication['userId'], commentId: Comment['id'],
        transaction: Transaction) => {

        // no notificar si el usuario comenta su propia publicación
        if (publicationUserId === actorId) return

        await notificationRepository.createNotification({
            recipientId: publicationUserId,
            actorId,
            type: NotificationType.PUBLICATION_COMMENT,
            commentId
        }, transaction)
    }

    static notifyCommentReply = async (actorId: User['id'], parentCommentUserId: Comment['userId'], commentId: Comment['id'],
        transaction: Transaction) => {

        // no notificar si el usuario responde a su propio comentario
        if (parentCommentUserId === actorId) return

        await notificationRepository.createNotification({
            recipientId: parentCommentUserId,
            actorId,
            type: NotificationType.COMMENT_REPLY,
            commentId
        }, transaction)
    }

    static notifyCommentReaction = async (actorId: User['id'], comment: Comment, transaction: Transaction) => {
        // no notificar si el usuario reacciona a su propio comentario
        if (comment.userId === actorId) return

        // dedup: si ya se notificó esta misma reacción hace poco (toggle react/unreact), no repetir
        const since = new Date(Date.now() - NOTIFICATION_DEDUP_WINDOW_MS)

        const recent = await notificationRepository.findRecentNotification({
            recipientId: comment.userId,
            actorId,
            type: NotificationType.COMMENT_REACTION,
            commentId: comment.id
        }, since, transaction)

        if (recent) return

        await notificationRepository.createNotification({
            recipientId: comment.userId,
            actorId,
            type: NotificationType.COMMENT_REACTION,
            commentId: comment.id
        }, transaction)
    }

    static notifyNewFollow = async (actorId: User['id'], recipientId: User['id'], transaction: Transaction) => {
        // no notificar si de algún modo se sigue a sí mismo
        if (recipientId === actorId) return

        // dedup: si ya se notificó este mismo follow hace poco (toggle follow/unfollow), no repetir
        const since = new Date(Date.now() - NOTIFICATION_DEDUP_WINDOW_MS)

        const recent = await notificationRepository.findRecentNotification({
            recipientId,
            actorId,
            type: NotificationType.NEW_FOLLOW
        }, since, transaction)

        if (recent) return

        await notificationRepository.createNotification({
            recipientId,
            actorId,
            type: NotificationType.NEW_FOLLOW
        }, transaction)
    }

    static notifyFollowersOnNewVacancy = async (actorId: User['id'], vacancyId: Vacancy['id'], transaction: Transaction) => {
        const followerIds = await followRepository.getFollowerIds(actorId, transaction)

        if (followerIds.length === 0) return

        const rows = followerIds.map(followerId => ({
            recipientId: followerId,
            actorId,
            type: NotificationType.NEW_VACANCY,
            vacancyId,
            emailStatus: EmailStatus.PENDING
        }))

        await notificationRepository.createNotificationsBulk(rows, transaction)
    }

    static notifyCompanyOnNewApplication = async (actorId: User['id'], vacancyCompanyUserId: User['id'], vacancyApplicationId: VacancyApplication['id'], transaction: Transaction) => {
        await notificationRepository.createNotification({
            recipientId: vacancyCompanyUserId,
            actorId,
            type: NotificationType.NEW_APPLICATION,
            vacancyApplicationId,
            emailStatus: EmailStatus.PENDING
        }, transaction)
    }

    static notifyNewSocialMessage = async (actorId: User['id'], recipientId: User['id'], socialChatId: SocialChat['id'], transaction: Transaction) => {
        // replace → siempre una sola noti por chat social, fresca y sin leer.
        await notificationRepository.deleteSocialMessageNotification(recipientId, socialChatId, transaction)

        await notificationRepository.createNotification({
            recipientId,
            actorId,
            type: NotificationType.NEW_SOCIAL_MESSAGE,
            socialChatId,
            emailStatus: EmailStatus.PENDING
        }, transaction)
    }

    static notifyNewApplicationMessage = async (actorId: User['id'], recipientId: User['id'], vacancyApplicationId: VacancyApplication['id'], transaction: Transaction) => {
        // replace → siempre una sola noti por chat de postulación, fresca y sin leer.
        await notificationRepository.deleteApplicationMessageNotification(recipientId, vacancyApplicationId, transaction)

        await notificationRepository.createNotification({
            recipientId,
            actorId,
            type: NotificationType.NEW_APPLICATION_MESSAGE,
            vacancyApplicationId,
            emailStatus: EmailStatus.PENDING
        }, transaction)
    }

    static notifyCandidateOnApplicationStatusChange = async (actorId: User['id'], candidateUserId: User['id'], vacancyApplicationId: VacancyApplication['id'], transaction: Transaction) => {
        await notificationRepository.deleteApplicationStatusNotification(vacancyApplicationId, transaction)

        await notificationRepository.createNotification({
            recipientId: candidateUserId,
            actorId,
            type: NotificationType.APPLICATION_STATUS_CHANGED,
            vacancyApplicationId,
            emailStatus: EmailStatus.PENDING
        }, transaction)
    }

    static updateNotificationPreferences = async (candidateId: Candidate['id'] | null, companyId: Company['id'] | null,
        data: UpdateNotificationPreferencesDto) => {

        if (candidateId) {
            await notificationRepository.updateCandidateNotificationPreference(candidateId, data as UpdateCandidateNotificationPreferencesDto)
            return
        }

        if (companyId) {
            await notificationRepository.updateCompanyNotificationPreference(companyId, data as UpdateCompanyNotificationPreferencesDto)
            return
        }

        throw new HttpError(500, "No se encontró candidato ni empresa asociado al usuario")
    }

    static getNotifications = async (userId: UserPayload['id'], cursor: number | null, limit: number, unreadOnly: boolean) => {
        const notificationsList = await notificationRepository.getNotificationsQuery(userId, cursor, limit + 1, unreadOnly)

        const hasMore = notificationsList.length > limit;

        const slicedNotifications = notificationsList.slice(0, limit);

        const nextCursor: number | null = hasMore ? slicedNotifications[slicedNotifications.length - 1].id : null

        return {
            notifications: slicedNotifications,
            hasMore,
            nextCursor
        }
    }


    static getNotificationPreferences = async (candidateId: Candidate['id'] | null, companyId: Company['id'] | null) => {
        const preference = candidateId
            ? await notificationRepository.getCandidateNotificationPreferenceQuery(candidateId)
            : companyId
                ? await notificationRepository.getCompanyNotificationPreferenceQuery(companyId)
                : null

        if (!candidateId && !companyId) throw new HttpError(500, "No se encontró candidato ni empresa asociado al usuario")

        if (!preference) throw new HttpError(500, "No se encontraron preferencias asociadas al usuario")

        return preference
    }

    static getUnreadNotificationsCount = async (userId: User['id']) => {
        const count = await notificationRepository.countUnreadForUser(userId)

        return { count }
    }

    static markAllNotificationsAsRead = async (userId: User['id']) => {
        await notificationRepository.markAllAsReadForUser(userId)
    }

    static deleteNotification = async (notification: Notification) => {
        await notification.destroy()
    }

    static markNotificationAsRead = async (notification: Notification) => {
        notification.isRead = true
        await notification.save()
    }
}
