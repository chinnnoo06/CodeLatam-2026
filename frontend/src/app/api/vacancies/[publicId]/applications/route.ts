import { VacancyApplicationsResponseSchema } from "@/schemas/vacancy/application/application.response.schema";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";

export async function GET(request: Request, { params }: { params: Promise<{ publicId: string }> }) {
    const { publicId } = await params

    const { searchParams } = new URL(request.url)

    const cursor = searchParams.get("cursor")
    const search = searchParams.get("search");
    const status = searchParams.get("status")

    await verifySession()

    const token = await getToken()

    const queryParams = new URLSearchParams();

    if (cursor) {
        queryParams.set("cursor", cursor)
    }

    if (search && search.trim() !== "") {
        queryParams.set("search", search);
    }

    if (status) {
        queryParams.set("status", status)
    }

    const url = `${process.env.API_URL}/vacancies/${publicId}/applications?${queryParams.toString()}`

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

    const result = VacancyApplicationsResponseSchema.safeParse(json)

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}

