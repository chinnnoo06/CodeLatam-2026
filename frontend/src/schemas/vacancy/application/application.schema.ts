import { ApplicationStatusSchema } from "@/schemas/enums/status.schema";
import { z } from "zod";
import { ApplicationChatPreviewSchema } from "./chat/applicationChat.schema";

export const VacancyApplicationPreviewSchema = z.object({
    id: z.number().nonnegative(),
    status: ApplicationStatusSchema,
    chatPreview: ApplicationChatPreviewSchema.nullable()
})

export const VacancyApplicationSchema = VacancyApplicationPreviewSchema.extend({
    id: z.number().nonnegative(),
    createdAt: z.string().datetime({ offset: true }),
    candidate: z.object({
        id: z.number().nonnegative(),
        name: z.string(),
        user: z.object({
            id: z.number().nonnegative(),
            publicId: z.uuid(),
            userName: z.string(),
            profilePhoto: z.string(),
            role: z.literal("candidate"),
        }),
    }),
})

export type VacancyApplication = z.infer<typeof VacancyApplicationSchema>

export type VacancyApplicationPreview = z.infer<typeof VacancyApplicationPreviewSchema>