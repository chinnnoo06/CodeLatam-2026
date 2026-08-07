"use server"

import { ErrorResponseSchema, SuccessResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { UpdateRfcForm, UpdateRfcFormSchema } from "@/schemas/user/company/company.form.schema"
import { getToken } from "@/services/server/auth/token"
import { revalidatePath } from "next/cache"

export const updateRfc = async (data: UpdateRfcForm): Promise<ActionState> => {
    const parsed = UpdateRfcFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/companies/update-rfc`

    const token = await getToken()

    const formData = new FormData()

    formData.append("rfc", parsed.data.rfc)
    formData.append("proofOfTaxStatus", parsed.data.proofOfTaxStatus)


    const req = await fetch(url, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: formData
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        return {
            error: message ?? "Error Desconocido"
        }
    }

    const success = SuccessResponseSchema.parse(json)

    revalidatePath("/settings/rfc")

    return {
        error: '',
        success: success.message,
    }

}