"use server"

import { ErrorResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { ResultUser } from "@/schemas/social/userSearch/userSearch.schema"
import { getToken } from "@/services/server/auth/token"

export const addToSearchHistory = async (resultUserPublicId: ResultUser['publicId']): Promise<ActionState> => {
    const url = `${process.env.API_URL}/users/search-history/${resultUserPublicId}`

    const token = await getToken()

    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        return {
            error: message ?? "Error Desconocido",
        }
    }

    return {
        error: '',
    }
}