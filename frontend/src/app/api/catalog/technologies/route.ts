import { TechnologySchema } from "@/schemas/catalog/catalog.schema";
import z from "zod";

export async function GET(request: Request) {
    const url = `${process.env.API_URL}/catalog/technologies`

    const req = await fetch(url, {
        headers: {
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        }
    })

    const json = await req.json()

    if (!req.ok) {
        return Response.json(json.error, { status: 403 })
    }

    const result = z.array(TechnologySchema).safeParse(json.technologies);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}

