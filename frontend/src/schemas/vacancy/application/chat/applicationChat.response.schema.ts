import { z } from "zod";
import { ApplicationChatMessageSchema } from "./applicationChat.schema";

export const ApplicationChatMessagesResponseSchema = z.object({
  messages: z.array(ApplicationChatMessageSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export type ApplicationChatMessagesResponse = z.infer<typeof ApplicationChatMessagesResponseSchema>