"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { NonAdminUserRole } from "@/schemas/enums.schema"
import { NotificationPreferencesFormValues, notificationPreferencesFormSchemaByRole } from "@/schemas/social/notification/notification.form.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const updateNotificationPreferences = async (role: NonAdminUserRole, data: NotificationPreferencesFormValues): Promise<ActionState> => {
    const parsed = notificationPreferencesFormSchemaByRole[role].safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/notifications/preferences`

    const token = await getToken()

    const req = await fetch(url, {
        method: "PUT",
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

    const success = SuccessResponseSchema.parse(json)

    revalidatePath("/settings/notifications")

    return {
        error: "",
        success: success.message
    }
}
