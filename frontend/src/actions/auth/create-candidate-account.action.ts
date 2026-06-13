"use server"

import { DraftCandidate, DraftCandidateSchema } from "@/schemas/auth/candidate-register.schema"
import { ErrorResponseSchema } from "@/schemas/common/common.response.schema"
import { redirect } from "next/navigation"

type ActionState = {
    fieldErrors: Record<string, string>
    error: string,
}

export const createCandidateAccount = async (draftCandidate: Partial<DraftCandidate>): Promise<ActionState> => {
    const register = DraftCandidateSchema.safeParse(draftCandidate)

    if (!register.success) {
        const fieldErrors: Record<string, string> = {}

        register.error.issues.forEach(issue => {
            const key = issue.path[0] as string
            fieldErrors[key] = issue.message
        })

        return {
            fieldErrors,
            error: ''
        }
    }

    const url = `${process.env.API_URL}/auth/create-account/candidate`

    const formData = new FormData()

    Object.entries(register.data).forEach(([key, value]) => {

        if (value === undefined || value === null) return

        // array technologies
        if (Array.isArray(value)) {
            formData.append(key, JSON.stringify(value))
            return
        }

        // file
        if (value instanceof File) {
            formData.append(key, value)
            return
        }

        formData.append(key, String(value))
    })

    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: formData
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        return {
            fieldErrors: {},
            error: message ?? "Error Desconocido"
        }
    }

    redirect(`/send-verification?email=${register.data.email}`)

    return undefined as never

}