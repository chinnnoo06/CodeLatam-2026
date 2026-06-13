"use server"

import { RecoverPasswordForm, RecoverPasswordFormSchema } from "@/schemas/auth/password.schema"
import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"

export const recoverPassword = async (token: string, data: RecoverPasswordForm): Promise<ActionState> => {
    const parsed = RecoverPasswordFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/auth/save-new-password`

    const req = await fetch(url, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify({
            token,
            newPassword: parsed.data.newPassword,
            confirmNewPassword: parsed.data.confirmNewPassword
        })
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        return {
            error: message ?? "Error Desconocido"
        }
    }

    const success = SuccessResponseSchema.parse(json)

    return {
        error: '',
        success: success.message
    }

}