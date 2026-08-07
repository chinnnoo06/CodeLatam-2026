import { PublicationParentCommentsResponseSchema } from "@/schemas/publication/comments/comment.response.schema"
import { verifySession } from "@/services/server/auth/dal"
import { getToken } from "@/services/server/auth/token"

export async function GET(request: Request, { params }: { params: Promise<{ publicId: string }> }) {
    const { publicId } = await params

    const { searchParams } = new URL(request.url)

    const cursorId = searchParams.get("cursorId")
    const cursorScore = searchParams.get("cursorScore")

    await verifySession()

    const token = await getToken()

    const queryParams = new URLSearchParams();

    if (cursorId && cursorScore) {
        queryParams.set("cursorId", cursorId)
        queryParams.set("cursorScore", cursorScore)
    }

    const url = `${process.env.API_URL}/publications/${publicId}/comments?${queryParams.toString()}`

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

    const result = PublicationParentCommentsResponseSchema.safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}

