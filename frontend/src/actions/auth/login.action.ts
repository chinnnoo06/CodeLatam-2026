"use server"

import { SuccessLoginResponseSchema } from "@/schemas/auth/login/login.response.schemas"
import { LoginForm, LoginFormSchema } from "@/schemas/auth/login/login.schemas"
import { ErrorResponseSchema } from "@/schemas/common/common.response.schema"
import { ActionState } from "@/schemas/common/common.schema"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export const login = async (data: LoginForm) : Promise<ActionState> => {

    const parsed = LoginFormSchema.safeParse(data)

    if (!parsed.success) {
        return {
            error: "Datos inválidos"
        }
    }

    const url = `${process.env.API_URL}/auth/login`

    const req = await fetch(url, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        },
        body: JSON.stringify({
            email: parsed.data.email,
            password: parsed.data.password
        })
    })

    const json = await req.json()

    if (!req.ok) {
        const { message } = ErrorResponseSchema.parse(json)

        return {
            error: message ?? "Error Desconocido"
        }
    }

    const success = SuccessLoginResponseSchema.parse(json)

    const cookieStore = await cookies()

    cookieStore.set("token", success.token, {
        httpOnly: true,
        secure: false,
        path: "/",
        maxAge: 60 * 60 * 24
    })

    if (success.role === 'candidate' || success.role === 'company') {
        redirect('/home')
    }

    if (success.role === 'admin') {
        redirect('/admin')
    }

    return {
        error: ''
    }

}