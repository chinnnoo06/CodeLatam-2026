import { Technology } from "@/schemas/catalog/catalog.schema";

export const getTechnologiesService = async (): Promise<Technology[]> => {
    const url = `/api/catalog/technologies`;

    const req = await fetch(url, {
        method: "GET",
        next: { revalidate: 86400 }
    });

    return req.json()
}