"use server"

import { ErrorResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { SimpleStatusSchema } from "@/schemas/enums/status.schema"
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema"
import { ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { getToken } from "@/services/server/auth/token"

export const toggleApplicationChatStatus = async (vacancyPublicId: Vacancy['publicId'], applicationId: VacancyApplication['id'],
    chatId: ApplicationChatPreview['id'], statusData: ApplicationChatPreview['status']): Promise<ActionState> => {

    const parsed = SimpleStatusSchema.safeParse(statusData)

    if (!parsed.success) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }

    const url = `${process.env.API_URL}/vacancy/${vacancyPublicId}/applications/${applicationId}/chat/${chatId}/status`

    const token = await getToken()

    const status = parsed.data

    const req = await fetch(url, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
          body: JSON.stringify({status})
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