"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState, UserNameForm, UserNameFormSchema } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const updateUserName = async (data: UserNameForm): Promise<ActionState> => {
    const parsed = UserNameFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/users/update-username`

    const token = await getToken()

    const req = await fetch(url, {
        method: 'PATCH',
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify({
            userName: parsed.data.userName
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

    revalidatePath("/settings/username")

    return {
        error: '',
        success: success.message
    }
}