import { VacanciesListResponseSchema } from "@/schemas/vacancy/vacancy.response.schema"
import { verifySession } from "@/services/server/auth/dal"
import { getToken } from "@/services/server/auth/token"

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)

    const cursor = searchParams.get("cursor")
    const status = searchParams.get("status")

    await verifySession("candidate")

    const token = await getToken()

    const queryParams = new URLSearchParams();

    if (cursor) {
        queryParams.set("cursor", cursor)
    }

    if (status) {
        queryParams.set("status", status)
    }

    const url = `${process.env.API_URL}/vacancy/applied?${queryParams.toString()}`

    const req = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        }
    })

    const json = await req.json()

    if (!req.ok) {
        return Response.json(json.error, { status: 403 })
    }

    const result = VacanciesListResponseSchema.safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}