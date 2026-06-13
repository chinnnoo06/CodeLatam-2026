import z from "zod";
import { TimeToCompleteStudiesSchema } from "../enums/candidate.schema";

export const CandidateSchema = z.object({
    id: z.number().nonnegative(),
    name: z.string(),
    surname: z.string(),
    aboutMe: z.string(),
    dateOfBirth: z.string(),
    address: z.string(),
    cv: z.string().nullable(),
    timeToCompleteStudies: TimeToCompleteStudiesSchema.nullable(),
    user: z.object({
        id: z.number().nonnegative(),
        email: z.string(),
        userName: z.string(),
        profilePhoto: z.string(),
        role: z.literal("candidate"),
        publicId: z.uuid(),
    }),
    sexId: z.number().nonnegative(),
    stateId: z.number().nonnegative(),
    workingMethodId: z.number().nonnegative(),
    workdayTypeId: z.number().nonnegative(),
    universityId: z.number().nonnegative(),
    githubUrl: z.string().nullable(),
    portfolioUrl: z.string().nullable(),
})

export type Candidate = z.infer<typeof CandidateSchema>;