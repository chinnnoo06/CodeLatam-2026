"use server"

import { ErrorResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { Publication } from "@/schemas/publication/publication.schema"
import { getToken } from "@/services/server/auth/token"

export const toggleFavoritePublication = async (publicId: Publication['publicId'], action: boolean): Promise<ActionState> => {
    const url = `${process.env.API_URL}/publications/${publicId}/favorites`

    const token = await getToken()

    const method = action ? "POST" : "DELETE"

    const req = await fetch(url, {
        method,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        }
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        return {
            error: message ?? "Error Desconocido"
        }
    }

    return {
        error: ''
    }
}