import { z } from "zod";
import { StateSchema, TechnologySchema, WorkingMethodSchema } from "../catalog/catalog.schema";
import { ApplicationStatusSchema } from "../enums.schema";
import { VacancyApplicationPreviewSchema } from "./application/application.schema";
import { CompanyUserSchema } from "../user/user.schema";

export const VacancyInListSchema = z.object({
    id: z.number().nonnegative(),
    publicId: z.uuid(),
    title: z.string(),
    limitDate: z.string(),
    isPaused: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
    company: z.object({
        name: z.string(),
        user: CompanyUserSchema.omit({ email: true }),
    }),
    state: StateSchema,
    workingMethod: WorkingMethodSchema,
    workdayType: WorkingMethodSchema,
    isFavorite: z.boolean().nullable(),
    applicationStatus: ApplicationStatusSchema.nullable(),
    isExpired: z.boolean()
})

export const TechnologyRequiredSchema = z.object({
    id: z.number().nonnegative(),
    technology: TechnologySchema
})

export const VacancySchema = VacancyInListSchema.omit({ applicationStatus: true }).extend({
    application: VacancyApplicationPreviewSchema.nullable(),
    isAuthor: z.boolean().nullable(),
    description: z.string(),
    address: z.string(),
    technologiesRequired: z.array(TechnologySchema),
    applicationCount: z.number().nonnegative().nullable(),
})

export type VacancyInList = z.infer<typeof VacancyInListSchema>

export type Vacancy = z.infer<typeof VacancySchema>


