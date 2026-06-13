import { z } from "zod";

export const Step1FormCandidateSchema = z.object({
    name: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    surname: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    userName: z.string().min(1, "Campo obligatorio").max(25, "Máximo 25 caracteres").regex(/^\S+$/, "No se permiten espacios"),
    aboutMe: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
    email: z.string().min(1, { message: 'Campo obligatorio' }).email({ message: 'Email no válido' }).max(100, "Máximo 100 caracteres"),
    password: z.string().min(8, "Mínimo 8 caracteres").max(100, "Máximo 100 caracteres"),
    confirmPassword: z.string().min(8, "Mínimo 8 caracteres").max(100, "Máximo 100 caracteres"),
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
    stateId: z.coerce.number().min(1, "Campo obligatorio"),
    address: z.string().min(1, "Campo obligatorio").max(150, "Máximo 150 caracteres"),
    sexId: z.coerce.number().min(1, "Campo obligatorio"),
    githubUrl: z.string().url("La URL de github debe ser válida").max(255, "Máximo 255 caracteres").optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
    portfolioUrl: z.string().url("La URL del portafolio debe ser válida").max(255, "Máximo 255 caracteres").optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
    profilePhoto: z.any().optional(),
})
    .refine((data) => data.password === data.confirmPassword, {
        message: "Las contraseñas no coinciden",
        path: ["confirmPassword"],
    })

export const Step2FormCandidateSchema = z.object({
    universityId: z.coerce.number().min(1, "Campo obligatorio"),
    timeToCompleteStudies: z.string().optional(), // opcional para universidad 55
    workingMethodId: z.coerce.number().min(1, "Campo obligatorio"),
    workdayTypeId: z.coerce.number().min(1, "Campo obligatorio"),
    cv: z.any().optional(),
})
    // Validación condicional: si la universidad NO es 55, el tiempo restante es obligatorio
    .refine((data) => {
        if (data.universityId === 55) return true; // universidad 55 no requiere tiempo restante
        return data.timeToCompleteStudies && data.timeToCompleteStudies.length > 0;
    }, {
        message: "Tiempo restante es obligatorio",
        path: ["timeToCompleteStudies"],
    });


export const Step3FormCandidateSchema = z.object({
    technologiesSkills: z
        .array(z.number())
        .optional()
        .refine((arr) => {
            // Solo validar si el array existe y no está vacío
            if (!arr || arr.length === 0) return true;
            return arr.every((id) => Number.isInteger(id) && id > 0);
        }, {
            message: "Todos los IDs de tecnologías deben ser enteros válidos",
            path: ["technologiesSkills"],
        }),
});

export const DraftCandidateSchema = Step1FormCandidateSchema
    .merge(Step2FormCandidateSchema)
    .merge(Step3FormCandidateSchema);

export type DraftCandidate = z.infer<typeof DraftCandidateSchema>;