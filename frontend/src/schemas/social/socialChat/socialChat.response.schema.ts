import { z } from "zod";
import { SocialChatMessageSchema } from "./socialChat.schema";

export const SocialChatMessagesResponseSchema = z.object({
  messages: z.array(SocialChatMessageSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export type SocialChatMessagesResponse = z.infer<typeof SocialChatMessagesResponseSchema>