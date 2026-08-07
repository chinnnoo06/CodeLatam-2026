"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const verificationUpdateEmail = async (tokenToSend: string): Promise<ActionState> => {

    const url = `${process.env.API_URL}/users/confirm-update-email`

    const token = await getToken()
    
    const req = await fetch(url, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify({
            token: tokenToSend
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

    revalidatePath("/settings/email")

    return {
        error: '',
        success: success.message
    }

}