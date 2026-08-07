import { z } from "zod"
import { SearchHistoryItemSchema } from "@/schemas/social/userSearch/userSearch.schema";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";

export async function GET(request: Request) {
    await verifySession()

    const token = await getToken()
    
    const url = `${process.env.API_URL}/users/search-history`

    const req = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        }
    })

    const json = await req.json()

    if (!req.ok) {
        return Response.json(json.error, { status: 403 })
    }

    const result = z.array(SearchHistoryItemSchema).safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}