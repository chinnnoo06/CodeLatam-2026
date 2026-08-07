import z from "zod";

export const BasePublicationFormSchema = z.object({
    content: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
    hideComments: z.boolean({ error: "Campo obligatorio" }),
    hideLikes: z.boolean({ error: "Campo obligatorio" }),
    images: z.array(z.instanceof(File)).min(1).max(5)
})

export const PublicationFormSchema = BasePublicationFormSchema.pick({
    content: true,
    hideComments: true,
    hideLikes: true
})

export type BasePublicationForm = z.infer<typeof BasePublicationFormSchema>;

export type PublicationForm = z.infer<typeof PublicationFormSchema>;