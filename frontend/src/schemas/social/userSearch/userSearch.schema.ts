import { z } from "zod"
import { UserSchema } from "../../user/user.schema"
import { FollowStatusSchema } from "../follow/follow.schema"

export const ResultUserSchema = UserSchema.extend({
    mutualFollows: z.number().nonnegative(),
    followStatus: FollowStatusSchema
})

export const SearchHistoryItemSchema = z.object({
    id: z.number(),
    resultUser: ResultUserSchema
})

export type ResultUser = z.infer<typeof ResultUserSchema>

export type SearchHistoryItem = z.infer<typeof SearchHistoryItemSchema>