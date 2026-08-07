import { z } from "zod";

// --- Step 1 ---
const Step1BaseSchema = z.object({
    name: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    surname: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    userName: z.string().min(1, "Campo obligatorio").max(25, "Máximo 25 caracteres").regex(/^[a-zA-Z0-9_.]+$/, "Solo se permiten letras (sin acentos), números, guion bajo y punto"),
    aboutMe: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
    email: z.string().min(1, "Campo obligatorio").email({ message: 'Email no válido' }).max(100, "Máximo 100 caracteres"),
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
        }, { message: "La fecha no puede ser futura" })
        .refine((date) => {
            if (!date) return true
            const dob = new Date(date)
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            if (dob > today) return true
            let age = today.getFullYear() - dob.getFullYear()
            const monthDiff = today.getMonth() - dob.getMonth()
            const dayDiff = today.getDate() - dob.getDate()
            if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--
            return age >= 18
        }, { message: "Debes ser mayor de 18 años" }),
    stateId: z.coerce.number().min(1, "Campo obligatorio"),
    address: z.string().min(1, "Campo obligatorio").max(150, "Máximo 150 caracteres"),
    sexId: z.coerce.number().min(1, "Campo obligatorio"),
    githubUrl: z.string().url("La URL de github debe ser válida").max(255, "Máximo 255 caracteres")
        .regex(/^https:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+/, "Debe ser una URL de GitHub (https://github.com/...)")
        .optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
    portfolioUrl: z.string().url("La URL del portafolio debe ser válida").max(255, "Máximo 255 caracteres").optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
    profilePhoto: z.instanceof(File).refine(file => file.size > 0, "El archivo está vacío").refine(
        file => ["image/jpeg", "image/webp"].includes(file.type),
        "La imagen debe ser JPG, JPEG o WEBP"
    ).optional(),
});

export const Step1FormCandidateSchema = Step1BaseSchema.refine(
    (data) => data.password === data.confirmPassword,
    { message: "Las contraseñas no coinciden", path: ["confirmPassword"] }
);

// --- Step 2 ---
const Step2BaseSchema = z.object({
    universityId: z.coerce.number().min(1, "Campo obligatorio"),
    timeToCompleteStudies: z.string().optional(),
    workingMethodId: z.coerce.number().min(1, "Campo obligatorio"),
    workdayTypeId: z.coerce.number().min(1, "Campo obligatorio"),
    cv: z.any().optional(),
});

export const Step2FormCandidateSchema = Step2BaseSchema.refine((data) => {
    if (data.universityId === 55) return true;
    return data.timeToCompleteStudies && data.timeToCompleteStudies.length > 0;
}, {
    message: "Tiempo restante es obligatorio",
    path: ["timeToCompleteStudies"],
});

// --- Step 3
export const Step3FormCandidateSchema = z.object({
    technologiesSkills: z
        .array(z.number())
        .optional()
        .refine((arr) => {
            if (!arr || arr.length === 0) return true;
            return arr.every((id) => Number.isInteger(id) && id > 0);
        }, {
            message: "Todos los IDs de tecnologías deben ser enteros válidos",
            path: ["technologiesSkills"],
        }),
});

// --- Draft: mergeamos los BASE (ZodObject puros) y aplicamos los refinements al final ---
export const DraftCandidateSchema = Step1BaseSchema
    .merge(Step2BaseSchema)
    .merge(Step3FormCandidateSchema)
    .refine((data) => data.password === data.confirmPassword, {
        message: "Las contraseñas no coinciden",
        path: ["confirmPassword"],
    })
    .refine((data) => {
        if (data.universityId === 55) return true;
        return data.timeToCompleteStudies && data.timeToCompleteStudies.length > 0;
    }, {
        message: "Tiempo restante es obligatorio",
        path: ["timeToCompleteStudies"],
    });

export type DraftCandidate = z.infer<typeof DraftCandidateSchema>;