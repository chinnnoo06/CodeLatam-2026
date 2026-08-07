import { ApplicationStatus, SimpleStatus } from "@/schemas/enums.schema"
import { VacanciesResponseSchema } from "@/schemas/vacancy/vacancy.response.schema"
import { getToken } from "./auth/token"

export const getCompanyVacanciesFirstLoadService = async (publicId: string, status?: SimpleStatus) => {
    const queryParams = new URLSearchParams()

    queryParams.set("page", "1")

    if (status) {
        queryParams.set("status", status)
    }

    const url = `${process.env.API_URL}/vacancies/by-company/${publicId}?${queryParams.toString()}`

    const token = await getToken()

    const req = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
        },
    })

    const json = await req.json()
    
    const result = VacanciesResponseSchema.safeParse(json);

    if (!result.success) throw new Error("Invalid response")

    return result.data
}

export const getAppliedVacanciesFirstLoadService = async (status?: ApplicationStatus) => {
    const queryParams = new URLSearchParams()

    queryParams.set("page", "1")

    if (status) {
        queryParams.set("status", status)
    }

    const url = `${process.env.API_URL}/vacancies/applied?${queryParams.toString()}`

    const token = await getToken()

    const req = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
        },
    })

    const json = await req.json()

    const result = VacanciesResponseSchema.safeParse(json);

    if (!result.success) throw new Error("Invalid response")

    return result.data
}

export const getFavoriteVacanciesFirstLoadService = async () => {
    const queryParams = new URLSearchParams()

    queryParams.set("page", "1")

    const url = `${process.env.API_URL}/vacancies/favorites?${queryParams.toString()}`

    const token = await getToken()

    const req = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
        },
    })

    const json = await req.json()

    const result = VacanciesResponseSchema.safeParse(json);

    if (!result.success) throw new Error("Invalid response")

    return result.data
}