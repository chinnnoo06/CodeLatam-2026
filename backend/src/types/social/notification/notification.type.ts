import { NotificationType } from "../../enums/notification.enum"

export type NotificationDedupKey = {
    recipientId: number
    actorId: number | null
    type: NotificationType
    publicationId?: number | null
    commentId?: number | null
}

export type NotificationQuery = {
    id: number
    createdAt: Date
    type: NotificationType
    isRead: boolean
    socialChatId: number | null
    actor: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: string
    } | null
    publication: {
        publicId: string
        content: string
    } | null
    vacancy: {
        publicId: string
        title: string
    } | null
    comment: {
        id: number
        content: string
    } | null
    vacancyApplication: {
        id: number
        vacancy: {
            publicId: string
            title: string
        }
    } | null
}

export type CandidateNotificationPreferenceQuery = {
    emailOnApplicationStatusChange: boolean
    emailOnNewSocialMessage: boolean
    emailOnNewApplicationMessage: boolean
    emailOnNewVacancyFromFollowedCompany: boolean
}

export type CompanyNotificationPreferenceQuery = {
    emailOnNewApplication: boolean
    emailOnNewSocialMessage: boolean
    emailOnNewApplicationMessage: boolean
}