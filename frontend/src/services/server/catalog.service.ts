import { CatalogCandidateFormResponseSchema, CatalogCompanyFormResponseSchema, CatalogVacancyFormResponseSchema } from "@/schemas/catalog/catalog.response.schema";

export const getCatalogCandidateFormService = async () => {
    const url = `${process.env.API_URL}/catalog/candidate`;

    const req = await fetch(url, {
        method: "GET",
        headers: {
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string,
        },
        next: { revalidate: 86400 }
    });

    if (!req.ok) {
        throw new Error("Request Failed")
    }

    const json = await req.json();

    const result = CatalogCandidateFormResponseSchema.safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return result.data
}

export const getCatalogCompanyFormService = async () => {
    const url = `${process.env.API_URL}/catalog/company`;

    const req = await fetch(url, {
        method: "GET",
        headers: {
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string,
        },
        next: { revalidate: 86400 }
    });

    if (!req.ok) {
        throw new Error("Request Failed")
    }

    const json = await req.json();

    const result = CatalogCompanyFormResponseSchema.safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return result.data
}

export const getCatalogVacancyFormService = async () => {
    const url = `${process.env.API_URL}/catalog/vacancy`;

    const req = await fetch(url, {
        method: "GET",
        headers: {
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string,
        },
        next: { revalidate: 86400 }
    });

    if (!req.ok) {
        throw new Error("Request Failed")
    }

    const json = await req.json();

    const result = CatalogVacancyFormResponseSchema.safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return result.data
}