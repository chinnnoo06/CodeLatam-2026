"use server"

import { UpdatePasswordForm, UpdatePasswordFormSchema } from "@/schemas/auth/password.schema"
import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"

export const updatePassword = async (data: UpdatePasswordForm): Promise<ActionState> => {
    const parsed = UpdatePasswordFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/users/update-password`

    const token = await getToken()
    
    const req = await fetch(url, {
        method: 'PATCH',
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify({
            actualPassword: parsed.data.actualPassword,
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