import { z } from "zod"
import { SuggestedCandidateSchema, SuggestedCompanySchema } from "./suggestions.schema"
import { StateSchema, UniversitySchema } from "../../catalog/catalog.schema"

export const UniversitySuggestionsResponseSchema = z.object({
    university: UniversitySchema.nullable(),
    candidatesUsers: z.array(SuggestedCandidateSchema)
})

export const StateSuggestionsResponseSchema = z.object({
    state: StateSchema,
    candidatesUsers: z.array(SuggestedCandidateSchema)
})

export const CandidatesSuggestionsResponseSchema = z.object({
  candidatesUsers: z.array(SuggestedCandidateSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export const CompaniessSuggestionsResponseSchema = z.object({
  companiesUsers: z.array(SuggestedCompanySchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export type UniversitySuggestionsResponse = z.infer<typeof UniversitySuggestionsResponseSchema>

export type StateSuggestionsResponse = z.infer<typeof StateSuggestionsResponseSchema>

export type CandidatesSuggestionsResponse = z.infer<typeof CandidatesSuggestionsResponseSchema>

export type CompaniessSuggestionsResponse = z.infer<typeof CompaniessSuggestionsResponseSchema>