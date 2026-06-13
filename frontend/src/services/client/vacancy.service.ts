import { ApplicationStatus, SimpleStatus } from "@/schemas/enums/status.schema";
import { Vacancy } from "@/schemas/vacancy/vacancy.schema";
import { VacanciesListResponse } from "@/schemas/vacancy/vacancy.response.schema";
import { VacancyApplicationsResponse } from "@/schemas/vacancy/application/application.response.schema";
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema";
import { ApplicationChatMessage, ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema";
import { ApplicationChatMessagesResponse } from "@/schemas/vacancy/application/chat/applicationChat.response.schema";

export const getCompanyVacanciesService = async (publicId: Vacancy['publicId'], cursor: number | null, status?: SimpleStatus): Promise<VacanciesListResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (status) {
        queryParams.set("status", status)
    }

    const url = `/api/vacancy/by-company/${publicId}?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getAppliedVacanciesService = async (cursor: number | null, status?: ApplicationStatus): Promise<VacanciesListResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (status) {
        queryParams.set("status", status)
    }

    const url = `/api/vacancy/applied?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getFavoriteVacanciesService = async (cursor: number | null): Promise<VacanciesListResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/vacancy/favorites?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getVacancyService = async (publicId: Vacancy['publicId']): Promise<Vacancy> => {
    const url = `/api/vacancy/${publicId}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getVacancyApplicationsService = async (publicId: Vacancy['publicId'], cursor: number | null, search: string, status?: ApplicationStatus): Promise<VacancyApplicationsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (search.trim() !== "") {
        queryParams.set("search", search);
    }

    if (status) {
        queryParams.set("status", status)
    }

    const url = `/api/vacancy/${publicId}/applications?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getApplicationChatPreviewService = async (vacancyPublicId: Vacancy['publicId'], applicationId: VacancyApplication['id']): Promise<ApplicationChatPreview> => {
    const url = `/api/vacancy/${vacancyPublicId}/applications/${applicationId}/chat-preview`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getApplicationChatPreviewsService = async (vacancyPublicId: Vacancy['publicId'], applicationIds: number[]): Promise<ApplicationChatPreview[]> => {
    const url = `/api/vacancy/${vacancyPublicId}/applications/chat-previews`;

    const req = await fetch(url, {
        method: "POST",
        body: JSON.stringify({ applicationIds }),
    });

    return req.json()
}

export const getApplicationChatMessagesService = async (vacancyPublicId: Vacancy['publicId'], applicationId: VacancyApplication['id'],
    chatId: ApplicationChatPreview['id'], cursor: number | null,): Promise<ApplicationChatMessagesResponse> => {

    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/vacancy/${vacancyPublicId}/applications/${applicationId}/chat/${chatId}?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}