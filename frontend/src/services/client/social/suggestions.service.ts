import {CandidatesSuggestionsResponse, CompaniessSuggestionsResponse } from '@/schemas/social/suggestions/suggestions.response.schema'

export const getCandidatesSuggestionsService = async (cursor: number | null): Promise<CandidatesSuggestionsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/suggestions/candidates?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getCompaniesSuggestionsService = async (cursor: number | null): Promise<CompaniessSuggestionsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/suggestions/companies?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}
