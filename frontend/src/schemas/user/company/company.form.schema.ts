import z from "zod";
import { Step2FormCompanySchema } from "../../auth/company-register.schema";

export const UpdateCompanyFormSchema = z.object({
    name: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    description: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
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
    sectorId: z.number({ message: "Campo obligatorio" }).min(1, "Campo obligatorio"),
    companySizeId: z.number({ message: "Campo obligatorio" }).min(1, "Campo obligatorio"),
    webSiteUrl: z.string().url("La URL del sitio debe ser válida").max(255, "Máximo 255 caracteres").optional().or(z.literal("")).transform(v => v === "" ? undefined : v),
})

export const UpdateRfcFormSchema = Step2FormCompanySchema

export type UpdateRfcForm = z.infer<typeof UpdateRfcFormSchema>;

export type UpdateCompanyForm = z.infer<typeof UpdateCompanyFormSchema>