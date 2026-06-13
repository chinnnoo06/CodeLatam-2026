import { PublicationParentCommentsResponse, PublicationReplyCommentsResponse } from "@/schemas/publication/comments/comment.response.schema";
import { PublicationReactionsResponse, PublicationsListResponse } from "@/schemas/publication/publicacion.response.schema";
import { Publication } from "@/schemas/publication/publication.schema";

export const getProfilePublicationsService = async (publicId: string, cursor: number | null): Promise<PublicationsListResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/publication/by-user/${publicId}?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getProfileFavoritePublicationsService = async (cursor: number | null): Promise<PublicationsListResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/publication/favorites?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getPublicationService = async (publicId: string): Promise<Publication> => {
    const url = `/api/publication/${publicId}`;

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

    const url = `/api/publication/${publicId}/reactions?${queryParams.toString()}`;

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

    const url = `/api/publication/${publicId}/comments?${queryParams.toString()}`;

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

    const url = `/api/publication/${publicId}/comments/${commentId}?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}
