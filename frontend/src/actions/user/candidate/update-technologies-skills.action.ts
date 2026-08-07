"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const updateTechnologiesSkills = async (technologiesSkills: number[]): Promise<ActionState> => {

    if (!Array.isArray(technologiesSkills) || !technologiesSkills.every(id => Number.isInteger(id) && id > 0)) {
        return {
            error: "Datos inválidos",
            success: ""
        }
    }

    const url = `${process.env.API_URL}/candidates/technologies-skills`

    const token = await getToken()

    const req = await fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify({ technologiesSkills })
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