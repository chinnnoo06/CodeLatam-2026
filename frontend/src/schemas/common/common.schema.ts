import { z } from "zod";

export type ActionState = {
    error: string,
    success?: string
}

export const EmailFormSchema = z.object({
    email: z.string().min(1, { message: 'Campo obligatorio' }).email({ message: 'Email no válido' }).max(100, "Máximo 100 caracteres"),
})

export const UserNameFormSchema = z.object({
    userName: z.string().min(1, "Campo obligatorio").max(25, "Máximo 25 caracteres").regex(/^\S+$/, "No se permiten espacios"),
})

export type EmailForm = z.infer<typeof EmailFormSchema>;

export type UserNameForm = z.infer<typeof UserNameFormSchema>;