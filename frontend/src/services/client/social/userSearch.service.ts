import { SearchUsersResponse } from "@/schemas/social/userSearch/userSearch.response.schema";
import { SearchHistoryItem } from "@/schemas/social/userSearch/userSearch.schema";

export const getSearchedUsersService = async (cursor: number | null, search: string): Promise<SearchUsersResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (search.trim() !== "") {
        queryParams.set("search", search);
    }

    const url = `/api/users/search?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getSearchHistoryService = async (): Promise<SearchHistoryItem[]> => {
    const url = `/api/users/search-history`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}