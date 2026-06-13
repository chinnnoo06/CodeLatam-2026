"use server"

import { WorkExperienceForm, WorkExperienceFormSchema } from "@/schemas/candidate/workExperience/workExperience.form.schema"
import { WorkExperience } from "@/schemas/candidate/workExperience/workExperience.schema"
import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"

export const updateWorkExperience = async (workExperienceId: WorkExperience['id'], data: WorkExperienceForm): Promise<ActionState> => {

    const parsed = WorkExperienceFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }

    const url = `${process.env.API_URL}/candidate/work-experiences/${workExperienceId}`

    const token = await getToken()

    const req = await fetch(url, {
        method: "PATCH",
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
            success: ""
        }
    }

    const success = SuccessResponseSchema.parse(json)

    return {
        error: "",
        success: success.message
    }
}