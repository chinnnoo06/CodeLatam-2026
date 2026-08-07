"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const updateProfilePhoto = async (file: File): Promise<ActionState> => {
    if (!file) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/users/profile-photo`

    const token = await getToken()

    const formData = new FormData()

    formData.append("profilePhoto", file)

    const req = await fetch(url, {
        method: 'PATCH',
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: formData
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        return {
            error: message ?? "Error Desconocido"
        }
    }

    const success = SuccessResponseSchema.parse(json)

    revalidatePath("/settings/photo")

    return {
        error: '',
        success: success.message
    }
}