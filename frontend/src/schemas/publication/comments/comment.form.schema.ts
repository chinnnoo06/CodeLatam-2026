import z from "zod";

export const PublicationCommentFormSchema = z.object({
    content: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
    parentId: z.number().nonnegative().optional()
})

export type PublicationCommentForm = z.infer<typeof PublicationCommentFormSchema>