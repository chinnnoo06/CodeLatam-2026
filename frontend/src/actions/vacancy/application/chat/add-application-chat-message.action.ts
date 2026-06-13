"use server"

import { ErrorResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema"
import { ApplicationChatMessageForm, ApplicationChatMessageFormSchema } from "@/schemas/vacancy/application/chat/applicationChat.form.schema"
import { ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { getToken } from "@/services/server/auth/token"

export const addApplicationChatMessage = async (vacancyPublicId: Vacancy['publicId'], applicationId: VacancyApplication['id'],
    chatId: ApplicationChatPreview['id'], data: ApplicationChatMessageForm): Promise<ActionState> => {

    const parsed = ApplicationChatMessageFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }

    const url = `${process.env.API_URL}/vacancy/${vacancyPublicId}/applications/${applicationId}/chat/${chatId}/messages`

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
            error: message ?? "Error Desconocido",
            success: ''
        }
    }

    return {
        error: '',
    }
}