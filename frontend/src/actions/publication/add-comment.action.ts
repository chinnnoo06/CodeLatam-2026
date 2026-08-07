"use server"

import { ErrorResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { PublicationCommentForm, PublicationCommentFormSchema } from "@/schemas/publication/comments/comment.form.schema"
import { Publication } from "@/schemas/publication/publication.schema"
import { getToken } from "@/services/server/auth/token"

export const addComment = async (publicationPublicId: Publication['publicId'], data: PublicationCommentForm): Promise<ActionState> => {
    const parsed = PublicationCommentFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/publications/${publicationPublicId}/comments`

    const token = await getToken()

    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify(parsed.data)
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