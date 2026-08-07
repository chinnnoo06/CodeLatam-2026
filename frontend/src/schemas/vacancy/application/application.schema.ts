import { ApplicationStatusSchema } from "@/schemas/enums.schema";
import { z } from "zod";
import { ApplicationChatPreviewSchema } from "./chat/applicationChat.schema";
import { CandidateUserSchema } from "@/schemas/user/user.schema";

export const VacancyApplicationPreviewSchema = z.object({
    id: z.number().nonnegative(),
    status: ApplicationStatusSchema,
    chatPreview: ApplicationChatPreviewSchema.nullable()
})

export const VacancyApplicationSchema = VacancyApplicationPreviewSchema.extend({
    id: z.number().nonnegative(),
    createdAt: z.string().datetime({ offset: true }),
    candidate: z.object({
        name: z.string(),
        user: CandidateUserSchema.omit({ email: true }),
    }),
})

export type VacancyApplication = z.infer<typeof VacancyApplicationSchema>

export type VacancyApplicationPreview = z.infer<typeof VacancyApplicationPreviewSchema>