"use server"

import { ErrorResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { Publication } from "@/schemas/publication/publication.schema"
import { getToken } from "@/services/server/auth/token"

export const deleteComment = async (publicationPublicId: Publication['publicId'], commentId: number): Promise<ActionState> => {
    const url = `${process.env.API_URL}/publications/${publicationPublicId}/comments/${commentId}`

    const token = await getToken()

    const req = await fetch(url, {
        method: "DELETE",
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
        error: ""
    }
}