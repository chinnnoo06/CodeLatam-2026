import { PublicationReplyCommentsResponseSchema } from "@/schemas/publication/comments/comment.response.schema"
import { verifySession } from "@/services/server/auth/dal"
import { getToken } from "@/services/server/auth/token"

export async function GET(request: Request, { params }: { params: Promise<{ publicId: string, id: string }> }) {
    const { publicId, id } = await params

    const { searchParams } = new URL(request.url)

    const cursor = searchParams.get("cursor")

    await verifySession()

    const token = await getToken()

    const queryParams = new URLSearchParams();

    if (cursor) {
        queryParams.set("cursor", cursor)
    }

    const url = `${process.env.API_URL}/publications/${publicId}/comments/${id}?${queryParams.toString()}`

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

    const result = PublicationReplyCommentsResponseSchema.safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}

