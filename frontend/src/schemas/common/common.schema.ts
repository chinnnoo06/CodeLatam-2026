import { z } from "zod";

export type ActionState = {
    error: string,
    success?: string
}

export const EmailFormSchema = z.object({
    email: z.string().min(1, { message: 'Campo obligatorio' }).email({ message: 'Email no válido' }).max(100, "Máximo 100 caracteres"),
})

export const UserNameFormSchema = z.object({
    userName: z.string().min(1, "Campo obligatorio").max(25, "Máximo 25 caracteres").regex(/^[a-zA-Z0-9_.]+$/, "Solo se permiten letras (sin acentos), números, guion bajo y punto"),
})

export type EmailForm = z.infer<typeof EmailFormSchema>;

export type UserNameForm = z.infer<typeof UserNameFormSchema>;

export const ChatMessageFormSchema = z.object({
    content: z.string().trim().min(1, "Campo obligatorio").max(500, "Máximo 500 caracteres"),
})

export type ChatMessageForm = z.infer<typeof ChatMessageFormSchema>

export const UnreadCountSchema = z.object({
    count: z.number().nonnegative(),
})

export type UnreadCount = z.infer<typeof UnreadCountSchema>;