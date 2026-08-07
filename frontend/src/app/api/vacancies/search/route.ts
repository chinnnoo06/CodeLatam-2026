import { VacanciesResponseWithPageSchema } from "@/schemas/vacancy/vacancy.response.schema";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)

    await verifySession("candidate")

    const token = await getToken()

    const queryParams = new URLSearchParams();

    const page = searchParams.get("page")
    if (page) {
        queryParams.set("page", page)
    }

    // filtros: solo se reenvían si vienen
    const workingMethodId = searchParams.get("workingMethodId")
    if (workingMethodId) {
        queryParams.set("workingMethodId", workingMethodId)
    }

    const workdayTypeId = searchParams.get("workdayTypeId")
    if (workdayTypeId) {
        queryParams.set("workdayTypeId", workdayTypeId)
    }

    const stateId = searchParams.get("stateId")
    if (stateId) {
        queryParams.set("stateId", stateId)
    }

    const technologiesRequired = searchParams.get("technologiesRequired")
    if (technologiesRequired) {
        queryParams.set("technologiesRequired", technologiesRequired)
    }

    const url = `${process.env.API_URL}/vacancies/search?${queryParams.toString()}`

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

    const result = VacanciesResponseWithPageSchema.safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}