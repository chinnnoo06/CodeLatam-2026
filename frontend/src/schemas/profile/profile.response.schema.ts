import z from "zod";
import { WorkExperienceSchema } from "../user/candidate/workExperience/workExperience.schema";
import { TechnologySchema } from "../catalog/catalog.schema";
import { CandidateProfileSchema, CompanyProfileSchema, ProfileStastSchema } from "./profile.schema";
import { FollowStatusSchema } from "../social/follow/follow.schema";

export const ProfileResponseSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("candidate"),
    candidate: CandidateProfileSchema,
    workExperiences: z.array(WorkExperienceSchema),
    technologiesSkills: z.array(TechnologySchema),
    stats: ProfileStastSchema,
    followStatus: FollowStatusSchema
  }),
  z.object({
    type: z.literal("company"),
    company: CompanyProfileSchema,
    stats: ProfileStastSchema,
    followStatus: FollowStatusSchema
  })
])

export type ProfileResponse = z.infer<typeof ProfileResponseSchema>;
