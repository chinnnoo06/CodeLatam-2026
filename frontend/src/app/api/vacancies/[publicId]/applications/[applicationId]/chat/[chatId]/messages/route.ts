import { ApplicationChatMessagesResponseSchema } from "@/schemas/vacancy/application/chat/applicationChat.response.schema";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";

type Params = {
    params: Promise<{
        publicId: string
        applicationId: string
        chatId: string
    }>
}

export async function GET(request: Request, { params }: Params) {
    const { publicId, applicationId, chatId } = await params

    const { searchParams } = new URL(request.url)

    const cursor = searchParams.get("cursor")

    await verifySession()

    const token = await getToken()

    const queryParams = new URLSearchParams();

    if (cursor) {
        queryParams.set("cursor", cursor)
    }

    const url = `${process.env.API_URL}/vacancies/${publicId}/applications/${applicationId}/chat/${chatId}/messages?${queryParams.toString()}`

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

    const result = ApplicationChatMessagesResponseSchema.safeParse(json)

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}