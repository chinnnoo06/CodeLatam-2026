import { NotificationTypeSchema } from "@/schemas/enums.schema";
import { PublicationParentCommentSchema } from "@/schemas/publication/comments/comment.schema";
import { PublicationSchema } from "@/schemas/publication/publication.schema";
import { UserSchema } from "@/schemas/user/user.schema";
import { VacancySchema } from "@/schemas/vacancy/vacancy.schema";
import z from "zod";

export const CandidateNotificationPreferenceSchema = z.object({
    emailOnApplicationStatusChange: z.boolean(),
    emailOnNewSocialMessage: z.boolean(),
    emailOnNewApplicationMessage: z.boolean(),
    emailOnNewVacancyFromFollowedCompany: z.boolean(),
})

export const CompanyNotificationPreferenceSchema = z.object({
    emailOnNewApplication: z.boolean(),
    emailOnNewSocialMessage: z.boolean(),
    emailOnNewApplicationMessage: z.boolean(),
})

export const NotificationSchema = z.object({
    id: z.number(),
    createdAt: z.string().datetime({ offset: true }),
    type: NotificationTypeSchema,
    isRead: z.boolean(),
    socialChatId: z.number().nullable(),
    actor: UserSchema.omit({ name: true }).nullable(),
    publication: PublicationSchema.pick({ publicId: true, content: true }).nullable(),
    vacancy: VacancySchema.pick({ publicId: true, title: true }).nullable(),
    comment: PublicationParentCommentSchema.pick({ id: true, content: true }).nullable(),
    vacancyApplication: z.object({
        id: z.number(),
        vacancy: VacancySchema.pick({ publicId: true, title: true }).nullable(),
    }).nullable()
})

export type CandidateNotificationPreference = z.infer<typeof CandidateNotificationPreferenceSchema>;

export type CompanyNotificationPreference = z.infer<typeof CompanyNotificationPreferenceSchema>;

export type Notification = z.infer<typeof NotificationSchema>;