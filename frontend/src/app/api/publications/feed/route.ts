import { PublicationsFeedResponseSchema } from "@/schemas/publication/publication.response.schema";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)

    const followingCursorId = searchParams.get("followingCursorId")
    const followingCursorBucket = searchParams.get("followingCursorBucket")

    const notFollowingCursorId = searchParams.get("notFollowingCursorId")
    const notFollowingCursorBucket = searchParams.get("notFollowingCursorBucket")

    await verifySession()

    const token = await getToken()

    const queryParams = new URLSearchParams();

    if (followingCursorId && followingCursorBucket) {
        queryParams.set("followingCursorId", followingCursorId)
        queryParams.set("followingCursorBucket", followingCursorBucket)
    }

    if (notFollowingCursorId && notFollowingCursorBucket) {
        queryParams.set("notFollowingCursorId", notFollowingCursorId)
        queryParams.set("notFollowingCursorBucket", notFollowingCursorBucket)
    }

    const url = `${process.env.API_URL}/publications/feed?${queryParams.toString()}`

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

    const result = PublicationsFeedResponseSchema.safeParse(json);

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}

