import { z } from "zod";
import { UserSchema } from "../../user/user.schema";

export const SocialChatPreviewSchema = z.object({
    id: z.number().nonnegative(),
    otherUser: UserSchema,
    lastMessage: z.object({
        content: z.string(),
        isRead: z.boolean(),
        isAuthor: z.boolean(),
        createdAt: z.string().datetime({ offset: true }),
    }).nullable()
})

export const SocialChatSchema = SocialChatPreviewSchema.omit({ lastMessage: true })

export const SocialChatMessageSchema = z.object({
    id: z.number().nonnegative(),
    socialChatId: z.number().nonnegative(),
    senderId: z.number().nonnegative(),
    content: z.string(),
    isRead: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
    isAuthor: z.boolean()
})

export type SocialChatPreview = z.infer<typeof SocialChatPreviewSchema>;

export type SocialChat = z.infer<typeof SocialChatSchema>;

export type SocialChatMessage = z.infer<typeof SocialChatMessageSchema>;