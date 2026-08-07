import z from "zod";
import { NotificationSchema } from "./notification.schema";

export const NotificationsResponseSchema = z.object({
    notifications: z.array(NotificationSchema),
    hasMore: z.boolean(),
    nextCursor: z.number().nullable()
})

export type NotificationsResponse = z.infer<typeof NotificationsResponseSchema>;