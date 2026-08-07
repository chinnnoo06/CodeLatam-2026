import { SocialChatSchema } from "@/schemas/social/socialChat/socialChat.schema";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id: publicId } = await params

    await verifySession()

    const token = await getToken()

    const url = `${process.env.API_URL}/social-chats/${publicId}`

    const req = await fetch(url, {
        method: "POST",
        headers: {
            'Authorization': `Bearer ${token}`,
            "Origin": process.env.NEXT_PUBLIC_DOMAIN as string
        }
    })

    const json = await req.json()

    if (!req.ok) {
        return Response.json(json.error, { status: 403 })
    }

    const result = SocialChatSchema.safeParse(json)

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}
