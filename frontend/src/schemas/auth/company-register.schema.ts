import { z } from "zod";

const Step1BaseCompanySchema = z.object({
    name: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    userName: z.string().min(1, "Campo obligatorio").max(25, "Máximo 25 caracteres").regex(/^[a-zA-Z0-9_.]+$/, "Solo se permiten letras (sin acentos), números, guion bajo y punto"),
    description: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
    email: z.string().min(1, { message: 'Campo obligatorio' }).email({ message: 'Email no válido' }).max(100, "Máximo 100 caracteres"),
    password: z.string().min(8, "Mínimo 8 caracteres").max(100, "Máximo 100 caracteres"),
    confirmPassword: z.string().min(8, "Mínimo 8 caracteres").max(100, "Máximo 100 caracteres"),
    creationDate: z.string()
        .min(1, "Campo obligatorio")
        .refine((date) => {
            if (!date) return true
            const inputDate = new Date(date)
            const today = new Date()

            today.setHours(0, 0, 0, 0)

            return inputDate <= today
        }, {
            message: "La fecha no puede ser mayor a la actual"
        }),
    sectorId: z.coerce.number().min(1, "Campo obligatorio"),
    companySizeId: z.coerce.number().min(1, "Campo obligatorio"),
    webSiteUrl: z.string().url("La URL del sitio debe ser válida").max(255, "Máximo 255 caracteres").optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
    profilePhoto: z.instanceof(File).refine(file => file.size > 0, "El archivo está vacío").refine(
        file => ["image/jpeg", "image/webp"].includes(file.type),
        "La imagen debe ser JPG, JPEG o WEBP"
    ).optional(),
});

export const Step1FormCompanySchema = Step1BaseCompanySchema.refine(
    (data) => data.password === data.confirmPassword,
    {
        message: "Las contraseñas no coinciden",
        path: ["confirmPassword"],
    }
);

export const Step2FormCompanySchema = z.object({
    rfc: z.string()
        .min(1, "Campo obligatorio")
        .transform(v => v.trim().toUpperCase())
        .refine((rfc) => {
            const rfcRegex = /^[A-ZÑ&]{3,4}[0-9]{6}[A-Z0-9]{3}$/
            return rfcRegex.test(rfc)
        }, {
            message: "El RFC ingresado no es válido. Debe tener el formato: EXT990101NI1"
        }),

    proofOfTaxStatus: z
        .instanceof(File, { message: "Campo obligatorio" })
        .refine(file => file.size > 0, "Campo obligatorio")
        .refine(file => file.type === "application/pdf", "El archivo debe ser PDF"),
});

// Mergeamos los objetos puros (base) y aplicamos el refine de contraseñas al final
export const DraftCompanySchema = Step1BaseCompanySchema
    .merge(Step2FormCompanySchema)
    .refine((data) => data.password === data.confirmPassword, {
        message: "Las contraseñas no coinciden",
        path: ["confirmPassword"],
    });

export type DraftCompany = z.infer<typeof DraftCompanySchema>;