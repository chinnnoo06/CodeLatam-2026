import { z } from "zod";
import { verifySession } from "@/services/server/auth/dal";
import { getToken } from "@/services/server/auth/token";
import { ApplicationChatPreviewSchema } from "@/schemas/vacancy/application/chat/applicationChat.schema";

export async function POST(request: Request, { params }: { params: Promise<{ publicId: string }> }) {
    const { publicId } = await params

    await verifySession("company")

    const token = await getToken()

    const body = await request.json();

    const parsed = z.array(z.number().int().positive()).safeParse(body?.applicationIds);

    if (!parsed.success) {
        return Response.json(
            { error: "Invalid applicationIds" },
            { status: 400 }
        );
    }

    const url = `${process.env.API_URL}/vacancies/${publicId}/applications/chat-previews`

    const req = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
        },
        body: JSON.stringify({
            applicationIds: parsed.data,
        }),
    });

    const json = await req.json()

    if (!req.ok) {
        return Response.json(json.error, { status: 403 })
    }

    const result = z.array(ApplicationChatPreviewSchema).safeParse(json)

    if (!result.success) {
        throw new Error("Invalid response");
    }

    return Response.json(result.data)
}

