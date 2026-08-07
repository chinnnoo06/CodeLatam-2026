"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { Notification } from "@/schemas/social/notification/notification.schema"
import { getToken } from "@/services/server/auth/token"

export const markNotificationAsRead = async (notificationId: Notification['id']): Promise<ActionState> => {

    const url = `${process.env.API_URL}/notifications/${notificationId}/read`

    const token = await getToken()

    const req = await fetch(url, {
        method: "PATCH",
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
            success: ''
        }
    }

    const success = SuccessResponseSchema.parse(json)

    return {
        error: "",
        success: success.message
    }
}