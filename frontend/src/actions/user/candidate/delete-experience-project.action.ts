"use server"

import { WorkExperience } from "@/schemas/user/candidate/workExperience/workExperience.schema"
import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const deleteExperienceProject = async (workExperienceId: WorkExperience['id'], experienceProjectId: WorkExperience['id']): Promise<ActionState> => {
    const url = `${process.env.API_URL}/candidates/work-experiences/${workExperienceId}/experience-projects/${experienceProjectId}`

    const token = await getToken()

    const req = await fetch(url, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        }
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