import { FollowersResponse, FollowingResponse } from "@/schemas/social/follow/follow.response.schema";

export const getFollowersService = async (publicId: string, cursor: number | null, search: string): Promise<FollowersResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (search.trim() !== "") {
        queryParams.set("search", search);
    }

    const url = `/api/follows/${publicId}/followers?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getFollowingService = async (publicId: string, cursor: number | null, search: string): Promise<FollowingResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (search.trim() !== "") {
        queryParams.set("search", search);
    }

    const url = `/api/follows/${publicId}/following?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}