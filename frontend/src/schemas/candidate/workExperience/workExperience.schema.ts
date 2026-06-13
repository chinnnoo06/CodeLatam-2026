import z from "zod";

export const ExperienceProjectSchema = z.object({
    id: z.number().nonnegative(),
    workExperienceId: z.number().nonnegative(),
    title: z.string(),
    description: z.string()

})

export const WorkExperienceSchema = z.object({
    id: z.number().nonnegative(),
    candidateId: z.number().nonnegative(),
    companyName: z.string(),
    startDate: z.string(),
    endDate: z.string().nullable(),
    ExperienceProjects: z.array(ExperienceProjectSchema)
})

export type WorkExperience = z.infer<typeof WorkExperienceSchema>;

export type ExperienceProject = z.infer<typeof ExperienceProjectSchema>;