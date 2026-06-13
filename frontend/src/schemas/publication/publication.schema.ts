import z from "zod";
import { FollowStatusSchema } from "../follow/follow.schema";

export const ImagePublicationSchema = z.object({
    image: z.string(),
})

export const PublicationInListSchema = z.object({
    id: z.number().nonnegative(),
    publicId: z.uuid(),
    userId: z.number().nonnegative(),
    imagesPublication: z.array(ImagePublicationSchema)
})

export const PublicationSchema = z.object({
    id: z.number().nonnegative(),
    publicId: z.uuid(),
    content: z.string(),
    hideLikes: z.boolean(),
    hideComments: z.boolean(),
    reactionsCount: z.number().nullable(),
    commentsCount: z.number().nullable(),
    createdAt: z.string().datetime({ offset: true }),
    user: z.object({
        id: z.number().nonnegative(),
        userName: z.string(),
        profilePhoto: z.string(),
        publicId: z.uuid(),
        role: z.union([z.literal("candidate"), z.literal("company")]),
        followStatus: FollowStatusSchema
    }),
    imagesPublication: z.array(ImagePublicationSchema),
    isAuthor: z.boolean(),
    isFavorite: z.boolean(),
    isLiked: z.boolean()
})

export const PublicationReactionSchema = z.object({
    id: z.number().nonnegative(),
    publicationId: z.number().nonnegative(),
    user: z.object({
        id: z.number().nonnegative(),
        publicId: z.uuid(),
        userName: z.string(),
        name: z.string(),
        profilePhoto: z.string(),
        role: z.union([z.literal("candidate"), z.literal("company")]),
        followStatus: FollowStatusSchema
    }),
})


export type PublicationInList = z.infer<typeof PublicationInListSchema>;

export type Publication = z.infer<typeof PublicationSchema>;

export type PublicationReaction = z.infer<typeof PublicationReactionSchema>