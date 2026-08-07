import { z } from "zod"
import {StateSuggestionsResponseSchema, UniversitySuggestionsResponseSchema } from '@/schemas/social/suggestions/suggestions.response.schema'
import { getToken } from '../auth/token';
import { TopUserSuggestionSchema } from '@/schemas/social/suggestions/suggestions.schema';

export const getUniversitySuggestionsService = async () => {
    const url = `${process.env.API_URL}/suggestions/university`

    const token = await getToken()

    const req = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
        },
    })

    const json = await req.json()
    
    const result = UniversitySuggestionsResponseSchema.safeParse(json)

    if (!result.success) throw new Error("Invalid response")

    return result.data
}

export const getStateSuggestionsService = async () => {
    const url = `${process.env.API_URL}/suggestions/state`

    const token = await getToken()

    const req = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
        },
    })

    const json = await req.json()
    
    const result = StateSuggestionsResponseSchema.safeParse(json)

    if (!result.success) throw new Error("Invalid response")

    return result.data
}

export const getTopUsersSuggestionsService = async () => {
    const url = `${process.env.API_URL}/suggestions/top`

    const token = await getToken()

    const req = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
        },
    })

    const json = await req.json()
    
    const result = z.array(TopUserSuggestionSchema).safeParse(json)

    if (!result.success) throw new Error("Invalid response")

    return result.data
}
