import z from "zod";

export const UpdateCandidateNotificationPreferencesFormSchema = z.object({
    emailOnApplicationStatusChange: z.boolean({ error: "Campo obligatorio" }),
    emailOnNewSocialMessage: z.boolean({ error: "Campo obligatorio" }),
    emailOnNewApplicationMessage: z.boolean({ error: "Campo obligatorio" }),
    emailOnNewVacancyFromFollowedCompany: z.boolean({ error: "Campo obligatorio" }),
})

export const UpdateCompanyNotificationPreferencesFormSchema = z.object({
    emailOnNewApplication: z.boolean({ error: "Campo obligatorio" }),
    emailOnNewSocialMessage: z.boolean({ error: "Campo obligatorio" }),
    emailOnNewApplicationMessage: z.boolean({ error: "Campo obligatorio" }),
})

export const notificationPreferencesFormSchemaByRole = {
    candidate: UpdateCandidateNotificationPreferencesFormSchema,
    company: UpdateCompanyNotificationPreferencesFormSchema
} as const

export type UpdateCandidateNotificationPreferencesForm = z.infer<typeof UpdateCandidateNotificationPreferencesFormSchema>;

export type UpdateCompanyNotificationPreferencesForm = z.infer<typeof UpdateCompanyNotificationPreferencesFormSchema>;

export type UpdateNotificationPreferencesForm = UpdateCandidateNotificationPreferencesForm | UpdateCompanyNotificationPreferencesForm;

export type NotificationPreferenceField = keyof UpdateCandidateNotificationPreferencesForm | keyof UpdateCompanyNotificationPreferencesForm;

export type NotificationPreferencesFormValues = Partial<Record<NotificationPreferenceField, boolean>>;
