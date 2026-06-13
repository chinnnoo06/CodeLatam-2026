import { z } from "zod";

export const LoginFormSchema = z.object({
    email: z.string().min(1, { message: 'Campo obligatorio' }).email({ message: 'Email no válido' }),
    password: z.string().min(1, "Campo obligatorio"),
})

export type LoginForm = z.infer<typeof LoginFormSchema>;