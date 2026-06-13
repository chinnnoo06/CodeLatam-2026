import { SimpleStatus } from "../../enums/commom.enum"
import { VacancyApplicationStatus } from "../../enums/vacancy.enum"

export type ApplicationChatPreviewQuery = {
    id: number,
    status: SimpleStatus
    vacancyApplicationId: number
    hasUnreadMessages: boolean
}

export type ApplicationPreview = {
    id: number
    status: VacancyApplicationStatus
    chatPreview: ApplicationChatPreviewQuery | null
}

export type VacancyApplicationQuery = {
    id: number
    status: string
    createdAt: Date
    updatedAt: Date

    candidate: {
        id: number
        name: string

        user: {
            id: number
            publicId: string
            userName: string
            profilePhoto: string | null
            role: string
        }
    }
}
