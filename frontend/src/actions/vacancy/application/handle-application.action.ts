"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { ApplicationStatus, ApplicationStatusSchema } from "@/schemas/enums/status.schema"
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { getToken } from "@/services/server/auth/token"

export const handleApplication = async (vacancyPublicId: Vacancy['publicId'], applicationId: VacancyApplication['id'],
    currentStatus: ApplicationStatus, nextStatus: ApplicationStatus): Promise<ActionState> => {

    const parsed = ApplicationStatusSchema.safeParse(nextStatus)

    if (!parsed.success) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }
    const validTransitions: Record<ApplicationStatus, ApplicationStatus[]> = {
        applied: ["reviewing"],
        reviewing: ["accepted", "rejected"],
        accepted: [],
        rejected: []
    }

    if (!validTransitions[currentStatus].includes(nextStatus)) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }

    const url = `${process.env.API_URL}/vacancy/${vacancyPublicId}/applications/${applicationId}/status`

    const token = await getToken()

    const req = await fetch(url, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify({status: parsed.data})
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
        error: '',
        success: success.message
    }
}