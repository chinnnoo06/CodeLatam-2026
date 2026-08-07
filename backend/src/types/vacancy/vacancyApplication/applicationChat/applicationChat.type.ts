import { SimpleStatus } from "../../../enums/commom.enum"

export type ApplicationChatPreviewQuery = {
    id: number,
    status: SimpleStatus
    vacancyApplicationId: number
    hasUnreadMessages: boolean
}