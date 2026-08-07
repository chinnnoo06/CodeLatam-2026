import { CreationAttributes, Op, Transaction } from "sequelize"
import CandidateNotificationPreference from "../../models/social/notification/CandidateNotificationPreference"
import CompanyNotificationPreference from "../../models/social/notification/CompanyNotificationPreference"
import Notification from "../../models/social/notification/Notification"
import User from "../../models/user/User"
import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"
import { UpdateCandidateNotificationPreferencesDto, UpdateCompanyNotificationPreferencesDto } from "../../types/social/notification/notification.dto"
import { CandidateNotificationPreferenceQuery, CompanyNotificationPreferenceQuery, NotificationDedupKey, NotificationQuery } from "../../types/social/notification/notification.type"
import { NotificationType, EmailStatus } from "../../types/enums/notification.enum"
import { UserPayload } from "../../types/user/user.type"
import Publication from "../../models/publication/Publication"
import Vacancy from "../../models/vacancy/Vacancy"
import Comment from "../../models/publication/comment/Comment"
import VacancyApplication from "../../models/vacancy/vacancyApplication/VacancyApplication"

export const notificationRepository = {

    async createNotification(data: CreationAttributes<Notification>, transaction?: Transaction) {
        return Notification.create(data, { transaction })
    },

    async findById(id: Notification['id']) {
        return Notification.findOne({ where: { id } })
    },

    async findRecentNotification(where: NotificationDedupKey, since: Date, transaction?: Transaction) {
        return Notification.findOne({
            where: {
                ...where,
                createdAt: { [Op.gt]: since }
            },
            transaction
        })
    },

    async createNotificationsBulk(rows: CreationAttributes<Notification>[], transaction?: Transaction) {
        if (rows.length === 0) return []

        return Notification.bulkCreate(rows, { transaction })
    },

    async deleteApplicationStatusNotification(vacancyApplicationId: Notification['vacancyApplicationId'], transaction?: Transaction) {
        return Notification.destroy({
            where: { type: NotificationType.APPLICATION_STATUS_CHANGED, vacancyApplicationId },
            transaction
        })
    },

    async deleteSocialMessageNotification(recipientId: Notification['recipientId'], socialChatId: Notification['socialChatId'], transaction?: Transaction) {
        return Notification.destroy({
            where: { type: NotificationType.NEW_SOCIAL_MESSAGE, recipientId, socialChatId },
            transaction
        })
    },

    async deleteApplicationMessageNotification(recipientId: Notification['recipientId'], vacancyApplicationId: Notification['vacancyApplicationId'], transaction?: Transaction) {
        return Notification.destroy({
            where: { type: NotificationType.NEW_APPLICATION_MESSAGE, recipientId, vacancyApplicationId },
            transaction
        })
    },

    async getPendingEmailNotifications(before: Date, limit: number) {
        return Notification.findAll({
            where: {
                emailStatus: EmailStatus.PENDING,
                createdAt: { [Op.lt]: before }
            },
            order: [["createdAt", "ASC"]],
            limit,
            include: [
                { model: User, as: "recipient", attributes: ["id", "email", "userName", "role"] },
                { model: User, as: "actor", attributes: ["id", "userName", "role"] }
            ]
        })
    },

    async markNotificationEmailSent(id: Notification['id']) {
        return Notification.update(
            { emailStatus: EmailStatus.SENT },
            { where: { id } }
        )
    },

    async markNotificationEmailFailed(id: Notification['id'], retryCount: Notification['retryCount'], emailStatus: EmailStatus) {
        return Notification.update(
            { emailStatus, retryCount },
            { where: { id } }
        )
    },

    async getCandidateEmailPreferenceByUserId(userId: User['id']) {
        return CandidateNotificationPreference.findOne({
            include: [{ model: Candidate, where: { userId }, attributes: [] }]
        })
    },

    async getCompanyEmailPreferenceByUserId(userId: User['id']) {
        return CompanyNotificationPreference.findOne({
            include: [{ model: Company, where: { userId }, attributes: [] }]
        })
    },

    async countUnreadForUser(recipientId: Notification['recipientId']) {
        return Notification.count({
            where: { recipientId, isRead: false }
        })
    },

    async markAllAsReadForUser(recipientId: Notification['recipientId']) {
        return Notification.update(
            { isRead: true },
            { where: { recipientId, isRead: false } }
        )
    },

    async deleteOldNotifications(before: Date) {
        return Notification.destroy({
            where: { createdAt: { [Op.lt]: before } }
        })
    },

    async createCandidateNotificationPreference(candidateId: CandidateNotificationPreference['candidateId'], transaction?: Transaction) {
        return CandidateNotificationPreference.create({ candidateId }, { transaction })
    },

    async createCompanyNotificationPreference(companyId: CompanyNotificationPreference['companyId'], transaction?: Transaction) {
        return CompanyNotificationPreference.create({ companyId }, { transaction })
    },

    async updateCandidateNotificationPreference(candidateId: CandidateNotificationPreference['candidateId'], data: UpdateCandidateNotificationPreferencesDto) {
        return CandidateNotificationPreference.update(data, { where: { candidateId } })
    },

    async updateCompanyNotificationPreference(companyId: CompanyNotificationPreference['companyId'], data: UpdateCompanyNotificationPreferencesDto) {
        return CompanyNotificationPreference.update(data, { where: { companyId } })
    },

    async getNotificationsQuery(userId: UserPayload['id'], cursor: number | null, limit: number, unreadOnly: boolean): Promise<NotificationQuery[]> {
        const notifications = await Notification.findAll({
            where: {
                recipientId: userId,
                ...(unreadOnly && {
                    isRead: false
                }),
                ...(cursor !== null && {
                    id: {
                        [Op.lt]: cursor
                    }
                })
            },
            limit,
            order: [["id", "DESC"]],
            attributes: {
                exclude: ["recipientId", "actorId", "publicationId", "vacancyId", "commentId",
                    "vacancyApplicationId", "retryCount", "emailStatus", "updatedAt"]
            },
            include: [
                {
                    model: User,
                    as: "actor",
                    required: false,
                    attributes: ["id", "userName", "profilePhoto", "publicId", "role"]
                },
                {
                    model: Publication,
                    as: "publication",
                    required: false,
                    attributes: ["publicId", "content"]
                },
                {
                    model: Vacancy,
                    as: "vacancy",
                    required: false,
                    attributes: ["publicId", "title"]
                },
                {
                    model: Comment,
                    as: "comment",
                    required: false,
                    attributes: ["id", "content"]
                },
                {
                    model: VacancyApplication,
                    as: "vacancyApplication",
                    required: false,
                    attributes: ["id"],
                    include: [
                        {
                            model: Vacancy,
                            as: "vacancy",
                            attributes: ["publicId", "title"]
                        }
                    ]
                }
            ]
        })

        return notifications.map(notification => notification.get({ plain: true })) as unknown as NotificationQuery[]
    },

    async getCandidateNotificationPreferenceQuery(candidateId: CandidateNotificationPreference['candidateId']): Promise<CandidateNotificationPreferenceQuery | null> {
        const preferences = await CandidateNotificationPreference.findOne({
            where: { candidateId },
            attributes: { exclude: ["id", "candidateId", "createdAt", "updatedAt"] },
        })

        if (!preferences) return null

        return preferences.get({ plain: true }) as unknown as CandidateNotificationPreferenceQuery
    },


    async getCompanyNotificationPreferenceQuery(companyId: CompanyNotificationPreference['companyId']): Promise<CompanyNotificationPreferenceQuery | null> {
        const preferences = await CompanyNotificationPreference.findOne({
            where: { companyId },
            attributes: { exclude: ["id", "companyId", "createdAt", "updatedAt"] },
        })

        if (!preferences) return null

        return preferences.get({ plain: true }) as unknown as CompanyNotificationPreferenceQuery
    },
}
