"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { DraftVacancy, DraftVacancySchema } from "@/schemas/vacancy/vacancy.form.schema"
import { getToken } from "@/services/server/auth/token"

type ActionState = {
    fieldErrors: Record<string, string>
    error: string,
    success: string
}

export const addVacancy = async (draftVacancy: Partial<DraftVacancy>): Promise<ActionState> => {
    const parsed = DraftVacancySchema.safeParse(draftVacancy)

    if (!parsed.success) {
        const fieldErrors: Record<string, string> = {}

        parsed.error.issues.forEach(issue => {
            const key = issue.path[0] as string
            fieldErrors[key] = issue.message
        })

        return {
            fieldErrors,
            error: '',
            success: ''
        }
    }

    const url = `${process.env.API_URL}/vacancies`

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
            fieldErrors: {},
            error: message ?? "Error Desconocido",
            success: ''
        }
    }

    const success = SuccessResponseSchema.parse(json)

    return {
        fieldErrors: {},
        error: '',
        success: success.message
    }
}