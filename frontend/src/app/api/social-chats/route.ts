import { SocialChatPreviewSchema } from "@/schemas/social/socialChat/socialChat.schema";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";
import { z } from "zod";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)

    const search = searchParams.get("search");

    await verifySession()

    const token = await getToken()

    const queryParams = new URLSearchParams();


    if (search && search.trim() !== "") {
        queryParams.set("search", search);
    }

    const url = `${process.env.API_URL}/social-chats?${queryParams.toString()}`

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

    const result = z.array(SocialChatPreviewSchema).safeParse(json)

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}

