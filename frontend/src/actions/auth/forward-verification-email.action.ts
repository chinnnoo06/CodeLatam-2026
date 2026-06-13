"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState, EmailFormSchema } from "@/schemas/common/common.schema"

export const forwardVerificationEmail = async (email: string): Promise<ActionState> => {

    const parsed = EmailFormSchema.safeParse({ email })

    if (!parsed.success) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/auth/forward-verification-email`

    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify({
           email: parsed.data.email
        })
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        if (message) {
            return {
                error: message,
                success: ""
            }
        }

        return {
            error: "Error desconocido",
            success: ""
        }
    }

    const success = SuccessResponseSchema.parse(json)

    return {
        error: '',
        success: success.message
    }

}