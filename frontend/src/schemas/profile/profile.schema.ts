import z from "zod";
import { TimeToCompleteStudiesSchema } from "../enums/candidate.schema";
import { CompanySizeSchema, SectorSchema, SexSchema, StateSchema, UniversitySchema, WorkingMethodSchema } from "../catalog/catalog.schema";

export const ProfileStastSchema = z.object({
  followersCount: z.number().nonnegative(),
  followingCount: z.number().nonnegative(),
  publicationsCount: z.number().nonnegative()
})

export type ProfileStasts = z.infer<typeof ProfileStastSchema>;

export const CandidateProfileSchema = z.object({
    id: z.number().nonnegative(),
    name: z.string(),
    surname: z.string(),
    aboutMe: z.string(),
    dateOfBirth: z.string().optional(),
    address: z.string().optional(),
    cv: z.string().nullable(),
    timeToCompleteStudies: TimeToCompleteStudiesSchema.nullable().optional(),
    user: z.object({
        id: z.number().nonnegative(),
        email: z.string().optional(),
        userName: z.string(),
        profilePhoto: z.string(),
        publicId: z.uuid(),
        role: z.literal("candidate"),
    }),
    sex: SexSchema.optional(),
    state: StateSchema.optional(),
    workingMethod: WorkingMethodSchema.optional(),
    workdayType: WorkingMethodSchema.optional(),
    university: UniversitySchema,
    githubUrl: z.string().nullable(),
    portfolioUrl: z.string().nullable(),
})


export const CompanyProfileSchema = z.object({
    id: z.number().nonnegative(),
    name: z.string(),
    description: z.string(),
    creationDate: z.string(),
    user: z.object({
        id: z.number().nonnegative(),
        userName: z.string(),
        profilePhoto: z.string(),
        role: z.literal("company"),
        publicId: z.uuid(),
    }),
    sector: SectorSchema,
    companySize: CompanySizeSchema,
    webSiteUrl: z.string().nullable()
})

export type CandidateProfile = z.infer<typeof CandidateProfileSchema>;

export type CompanyProfile = z.infer<typeof CompanyProfileSchema>;