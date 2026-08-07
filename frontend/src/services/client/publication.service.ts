import { PublicationParentCommentsResponse, PublicationReplyCommentsResponse } from "@/schemas/publication/comments/comment.response.schema";
import { PublicationReactionsResponse, PublicationsResponse, PublicationsFeedResponse } from "@/schemas/publication/publication.response.schema";
import { Publication } from "@/schemas/publication/publication.schema";

export const getProfilePublicationsService = async (publicId: string, cursor: number | null): Promise<PublicationsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/publications/by-user/${publicId}?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getProfileFavoritePublicationsService = async (cursor: number | null): Promise<PublicationsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/publications/favorites?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}


export const getublicationsFeedService = async (followingCursorId: number | null, followingCursorBucket: number | null,
    notFollowingCursorId: number | null, notFollowingCursorBucket: number | null
): Promise<PublicationsFeedResponse> => {
    const queryParams = new URLSearchParams()

    if (followingCursorId !== null && followingCursorBucket !== null) {
        queryParams.set("followingCursorId", String(followingCursorId))
        queryParams.set("followingCursorBucket", String(followingCursorBucket))
    }

    if (notFollowingCursorId !== null && notFollowingCursorBucket !== null) {
        queryParams.set("notFollowingCursorId", String(notFollowingCursorId))
        queryParams.set("notFollowingCursorBucket", String(notFollowingCursorBucket))
    }

    const url = `/api/publications/feed?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}


export const getPublicationService = async (publicId: string): Promise<Publication> => {
    const url = `/api/publications/${publicId}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getPublicationReactionsService = async (publicId: string, cursor: number | null, search: string): Promise<PublicationReactionsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (search.trim() !== "") {
        queryParams.set("search", search);
    }

    const url = `/api/publications/${publicId}/reactions?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getPublicationParentCommentsService = async (publicId: string, cursor: PublicationParentCommentsResponse['nextCursor']): Promise<PublicationParentCommentsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursorId", String(cursor.id))
        queryParams.set("cursorScore", String(cursor.relevanceScore))
    }

    const url = `/api/publications/${publicId}/comments?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getPublicationReplyCommentsService = async (publicId: string, commentId: number, cursor: number | null): Promise<PublicationReplyCommentsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/publications/${publicId}/comments/${commentId}?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}
