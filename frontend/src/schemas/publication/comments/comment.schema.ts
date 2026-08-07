import { UserSchema } from "@/schemas/user/user.schema";
import z from "zod";

export const PublicationParentCommentSchema = z.object({
    id: z.number().nonnegative(),
    content: z.string(),
    repliesCount: z.number(),
    reactionsCount: z.number(),
    createdAt: z.string().datetime({ offset: true }),
    user: UserSchema.omit({ name: true }),
    isAuthor: z.boolean(),
    isLiked: z.boolean(),
})

export const PublicationReplyCommentSchema = PublicationParentCommentSchema.omit({ repliesCount: true }).extend({
    parentId: z.number().nonnegative(),
    replyTo: z.object({
        id: z.number().nonnegative(),
        user: UserSchema.pick({ id: true, publicId: true, userName: true }),
    })
})

export type PublicationParentComment = z.infer<typeof PublicationParentCommentSchema>

export type PublicationReplyComment = z.infer<typeof PublicationReplyCommentSchema>

export type ReplyTo = {
    parentId: number
    replyToId: number
    username: string
} | null