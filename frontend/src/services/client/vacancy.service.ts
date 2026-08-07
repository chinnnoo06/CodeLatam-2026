import { ApplicationStatus, SimpleStatus } from "@/schemas/enums.schema";
import { Vacancy } from "@/schemas/vacancy/vacancy.schema";
import { VacanciesResponse, VacanciesResponseWithPage } from "@/schemas/vacancy/vacancy.response.schema";
import { VacancyApplicationsResponse } from "@/schemas/vacancy/application/application.response.schema";
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema";
import { ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema";
import { ApplicationChatMessagesResponse } from "@/schemas/vacancy/application/chat/applicationChat.response.schema";
import { SearchVacanciesFiltersForm } from "@/schemas/vacancy/vacancy.form.schema";

export const getCompanyVacanciesService = async (publicId: Vacancy['publicId'], cursor: number | null, status?: SimpleStatus): Promise<VacanciesResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (status) {
        queryParams.set("status", status)
    }

    const url = `/api/vacancies/by-company/${publicId}?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getAppliedVacanciesService = async (cursor: number | null, status?: ApplicationStatus): Promise<VacanciesResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (status) {
        queryParams.set("status", status)
    }

    const url = `/api/vacancies/applied?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getFavoriteVacanciesService = async (cursor: number | null): Promise<VacanciesResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/vacancies/favorites?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getSearchedVacanciesService = async (filters: SearchVacanciesFiltersForm, page: number | null): Promise<VacanciesResponseWithPage> => {
    const queryParams = new URLSearchParams()

    if (page !== null) {
        queryParams.set("page", String(page))
    }

    if (filters.workingMethodId !== undefined) {
        queryParams.set("workingMethodId", String(filters.workingMethodId))
    }

    if (filters.workdayTypeId !== undefined) {
        queryParams.set("workdayTypeId", String(filters.workdayTypeId))
    }

    if (filters.stateId !== undefined) {
        queryParams.set("stateId", String(filters.stateId))
    }

    if (filters.technologiesRequired && filters.technologiesRequired.length > 0) {
        queryParams.set("technologiesRequired", filters.technologiesRequired.join(","))
    }

    const url = `/api/vacancies/search?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getRecommendedVacanciesService = async (page: number | null): Promise<VacanciesResponseWithPage> => {
    const queryParams = new URLSearchParams()

    if (page !== null) {
        queryParams.set("page", String(page))
    }

    const url = `/api/vacancies/recommendations`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getVacancyService = async (publicId: Vacancy['publicId']): Promise<Vacancy> => {
    const url = `/api/vacancies/${publicId}`;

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

    const url = `/api/vacancies/${publicId}/applications?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getApplicationChatPreviewService = async (vacancyPublicId: Vacancy['publicId'], applicationId: VacancyApplication['id']): Promise<ApplicationChatPreview> => {
    const url = `/api/vacancies/${vacancyPublicId}/applications/${applicationId}/chat-preview`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getApplicationChatPreviewsService = async (vacancyPublicId: Vacancy['publicId'], applicationIds: number[]): Promise<ApplicationChatPreview[]> => {
    const url = `/api/vacancies/${vacancyPublicId}/applications/chat-previews`;

    const req = await fetch(url, {
        method: "POST",
        body: JSON.stringify({ applicationIds }),
    });

    return req.json()
}

export const getApplicationChatMessagesService = async (vacancyPublicId: Vacancy['publicId'], applicationId: VacancyApplication['id'],
    chatId: ApplicationChatPreview['id'], cursor: number | null): Promise<ApplicationChatMessagesResponse> => {

    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/vacancies/${vacancyPublicId}/applications/${applicationId}/chat/${chatId}/messages?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}