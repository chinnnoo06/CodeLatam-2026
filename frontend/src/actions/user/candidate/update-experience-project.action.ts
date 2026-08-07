"use server"

import { ExperienceProjectForm, ExperienceProjectFormSchema } from "@/schemas/user/candidate/workExperience/workExperience.form.schema"
import { WorkExperience } from "@/schemas/user/candidate/workExperience/workExperience.schema"
import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const updateExperienceProject = async (workExperienceId: WorkExperience['id'], experienceProjectId: WorkExperience['id'], data: ExperienceProjectForm): Promise<ActionState> => {

    const parsed = ExperienceProjectFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }

    const url = `${process.env.API_URL}/candidates/work-experiences/${workExperienceId}/experience-projects/${experienceProjectId}`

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

    revalidatePath("/my-profile")

    return {
        error: "",
        success: success.message
    }
}