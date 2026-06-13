import z from "zod";

export const WorkExperienceFormSchema = z.object({
    companyName: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    startDate: z.string()
        .min(1, "Campo obligatorio")
        .refine((date) => {
            const start = new Date(date)
            const today = new Date()
            today.setHours(0, 0, 0, 0)

            return start <= today
        }, {
            message: "La fecha no puede ser futura",
        }),
    endDate: z.string()
        .optional()
        .refine((date) => {
            if (!date) return true

            const end = new Date(date)
            const today = new Date()
            today.setHours(0, 0, 0, 0)

            return end <= today
        }, {
            message: "La fecha no puede ser futura",
        }),
})
    .refine((data) => {
        if (!data.endDate) return true

        const start = new Date(data.startDate)
        const end = new Date(data.endDate)

        return end >= start
    }, {
        message: "La fecha de fin no puede ser anterior a la fecha de inicio",
        path: ["endDate"],
    })

export const ExperienceProjectFormSchema = z.object({
    title: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    description: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres")
})

export type WorkExperienceForm = z.infer<typeof WorkExperienceFormSchema>;

export type ExperienceProjectForm = z.infer<typeof ExperienceProjectFormSchema>;