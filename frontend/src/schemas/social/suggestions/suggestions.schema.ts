import { z } from "zod"
import { UserSchema } from "../../user/user.schema"
import { FollowStatusSchema } from "../follow/follow.schema"

export const SuggestedCandidateSchema = UserSchema.extend({
    mutualFollows: z.number().nonnegative(),
    followStatus: FollowStatusSchema
})

export const SuggestedCompanySchema = UserSchema.extend({
    mutualFollows: z.number().nonnegative(),
    followStatus: FollowStatusSchema,
    activeVacanciesCount: z.number().nonnegative()
})

export const TopCandidateSchema = SuggestedCandidateSchema.extend({
    activeVacanciesCount: z.null()
})

export const TopUserSuggestionSchema = UserSchema.extend({
    mutualFollows: z.number().nonnegative(),
    followStatus: FollowStatusSchema,
    activeVacanciesCount: z.number().nonnegative().nullable()
})

export type TopUserSuggestion = z.infer<typeof TopUserSuggestionSchema>

export type SuggestedCandidate = z.infer<typeof SuggestedCandidateSchema>

export type SuggestedCompany = z.infer<typeof SuggestedCompanySchema>