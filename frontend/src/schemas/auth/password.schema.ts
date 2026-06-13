import { z } from "zod";

export const RecoverPasswordFormSchema = z.object({
    newPassword: z.string().min(8, "Mínimo 8 caracteres").max(100, "Máximo 100 caracteres"),
    confirmNewPassword: z.string().min(8, "Mínimo 8 caracteres").max(100, "Máximo 100 caracteres"),
})
    .refine((data) => data.newPassword === data.confirmNewPassword, {
        message: "Las contraseñas no coinciden",
        path: ["confirmNewPassword"],
    })

export const UpdatePasswordFormSchema = z.object({
    actualPassword: z.string().min(1, "Campo obligatorio"),
    newPassword: z.string().min(8, "Mínimo 8 caracteres").max(100, "Máximo 100 caracteres"),
    confirmNewPassword: z.string().min(8, "Mínimo 8 caracteres").max(100, "Máximo 100 caracteres"),
})
    .refine((data) => data.newPassword === data.confirmNewPassword, {
        message: "Las contraseñas no coinciden",
        path: ["confirmNewPassword"],
    })

export type RecoverPasswordForm = z.infer<typeof RecoverPasswordFormSchema>;

export type UpdatePasswordForm = z.infer<typeof UpdatePasswordFormSchema>;