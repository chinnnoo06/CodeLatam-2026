import z from "zod";

export const UpdateCandidateFormSchema = z.object({
    name: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    surname: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    aboutMe: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
    dateOfBirth: z.string()
        .min(1, "Campo obligatorio")

        .refine((date) => {
            if (!date) return true

            const dob = new Date(date)
            const today = new Date()

            today.setHours(0, 0, 0, 0)

            return dob <= today

        }, {
            message: "La fecha no puede ser futura",
        })

        .refine((date) => {
            if (!date) return true

            const dob = new Date(date)
            const today = new Date()

            today.setHours(0, 0, 0, 0)

            if (dob > today) return true

            let age = today.getFullYear() - dob.getFullYear()

            const monthDiff = today.getMonth() - dob.getMonth()
            const dayDiff = today.getDate() - dob.getDate()

            if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
                age--
            }

            return age >= 18

        }, {
            message: "Debes ser mayor de 18 años",
        }),
    stateId: z.number({ message: "Campo obligatorio" }).min(1, "Campo obligatorio"),
    address: z.string().min(1, "Campo obligatorio").max(150, "Máximo 150 caracteres"),
    sexId: z.number({ message: "Campo obligatorio" }).min(1, "Campo obligatorio"),
    universityId: z.number({ message: "Campo obligatorio" }).min(1, "Campo obligatorio"),
    timeToCompleteStudies: z.string().optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
    workingMethodId: z.number({ message: "Campo obligatorio" }).min(1, "Campo obligatorio"),
    workdayTypeId: z.number({ message: "Campo obligatorio" }).min(1, "Campo obligatorio"),
    githubUrl: z.string().url("La URL de github debe ser válida").max(255, "Máximo 255 caracteres")
        .regex(/^https:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+/, "Debe ser una URL de GitHub (https://github.com/...)")
        .optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
    portfolioUrl: z.string().url("La URL del portafolio debe ser válida").max(255, "Máximo 255 caracteres").optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
})
    // Validación condicional: si la universidad NO es 55, el tiempo restante es obligatorio
    .refine((data) => {
        if (data.universityId === 55) return true; // universidad 55 no requiere tiempo restante
        return data.timeToCompleteStudies && data.timeToCompleteStudies.length > 0;
    }, {
        message: "Campo obligatorio",
        path: ["timeToCompleteStudies"],
    });

export type UpdateCandidateForm = z.infer<typeof UpdateCandidateFormSchema>
