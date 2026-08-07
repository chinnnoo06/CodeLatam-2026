import { ApplicationChatPreviewSchema } from "@/schemas/vacancy/application/chat/applicationChat.schema";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";

type Params = {
    params: Promise<{ 
        publicId: string
        applicationId: string 
    }>
}

export async function GET(request: Request, { params }: Params) {
    const { publicId: vacancyPublicId, applicationId } = await params
    
    await verifySession("candidate")

    const token = await getToken()

    const url = `${process.env.API_URL}/vacancies/${vacancyPublicId}/applications/${applicationId}/chat-preview`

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

    const result = ApplicationChatPreviewSchema.safeParse(json)

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}

