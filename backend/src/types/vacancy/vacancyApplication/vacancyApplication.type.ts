import { VacancyApplicationStatus } from "../../enums/vacancy.enum"
import { ApplicationChatPreviewQuery } from "./applicationChat/applicationChat.type"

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
            profilePhoto: string
            role: string
        }
    }
}

export type ApplicationPreview = {
    id: number
    status: VacancyApplicationStatus
    chatPreview: ApplicationChatPreviewQuery | null
}
