import { SimpleStatusSchema } from "@/schemas/enums/status.schema";
import { z } from "zod";

export const ApplicationChatPreviewSchema = z.object({
    id: z.number().nonnegative(),
    status: SimpleStatusSchema,
    vacancyApplicationId: z.number().nonnegative(),
    hasUnreadMessages: z.boolean()
})

export const ApplicationChatMessageSchema = z.object({
    id: z.number().nonnegative(),
    applicationChatId: z.number().nonnegative(),
    senderId: z.number().nonnegative(),
    content: z.string(),
    isRead: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
    isAuthor: z.boolean()
})

export type ApplicationChatPreview = z.infer<typeof ApplicationChatPreviewSchema>

export type ApplicationChatMessage = z.infer<typeof ApplicationChatMessageSchema>