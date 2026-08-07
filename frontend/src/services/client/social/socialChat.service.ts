import { SocialChatMessagesResponse } from "@/schemas/social/socialChat/socialChat.response.schema";
import { SocialChat, SocialChatPreview } from "@/schemas/social/socialChat/socialChat.schema";

export const getSocialChatsListService = async (search: string): Promise<SocialChatPreview[]> => {
    const queryParams = new URLSearchParams()

    if (search.trim() !== "") {
        queryParams.set("search", search);
    }

    const url = `/api/social-chats?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getSocialChatService = async (publicId: string): Promise<SocialChat> => {
    const url = `/api/social-chats/${publicId}`;

    const req = await fetch(url, {
        method: "POST",
    });

    return req.json()
}

export const getSocialChatMessagesService = async (chatId: SocialChat['id'], cursor: number | null): Promise<SocialChatMessagesResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    const url = `/api/social-chats/${chatId}/messages?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getUnreadSocialChatsCountService = async () => {
    const url = `/api/social-chats/unread`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}