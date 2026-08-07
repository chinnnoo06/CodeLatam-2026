"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { BasePublicationForm, BasePublicationFormSchema, PublicationForm } from "@/schemas/publication/publication.form.schema"
import { getToken } from "@/services/server/auth/token"

export const addPublication = async (data: PublicationForm, files: File[]): Promise<ActionState> => {

    const fullObj: BasePublicationForm = {
        content: data.content,
        hideLikes: data.hideLikes,
        hideComments: data.hideComments,
        images: files
    }

    const parsed = BasePublicationFormSchema.safeParse(fullObj)

    if (!parsed.success) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }

    const url = `${process.env.API_URL}/publications`

    const token = await getToken()

    const formData = new FormData()

    formData.append("content", parsed.data.content)
    formData.append("hideLikes", String(parsed.data.hideLikes))
    formData.append("hideComments", String(parsed.data.hideComments))

    files.forEach(file => {
        formData.append("publicationPhotos", file)
    })

    const req = await fetch(url, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: formData
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        return {
            error: message ?? "Error Desconocido",
            success: ""
        }
    }

    const success = SuccessResponseSchema.parse(json)

    return {
        error: "",
        success: success.message
    }
}