"use server"

import { WorkExperienceForm, WorkExperienceFormSchema } from "@/schemas/user/candidate/workExperience/workExperience.form.schema"
import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const addWorkExperience = async (data: WorkExperienceForm): Promise<ActionState> =>  {

    const parsed = WorkExperienceFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }

    console.log(parsed)

    const url = `${process.env.API_URL}/candidates/work-experiences`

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

    console.log(json)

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