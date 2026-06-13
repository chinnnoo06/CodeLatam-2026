import z from "zod";

export const ApplicationChatMessageFormSchema = z.object({
    content: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
})

export type ApplicationChatMessageForm = z.infer<typeof ApplicationChatMessageFormSchema>