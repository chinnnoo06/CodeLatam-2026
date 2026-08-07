import { NotificationsResponse } from "@/schemas/social/notification/notification.response.schema";

export const getNotificationsService = async (cursor: number | null, unreadOnly: boolean): Promise<NotificationsResponse> => {
    const queryParams = new URLSearchParams()

    if (cursor !== null) {
        queryParams.set("cursor", String(cursor))
    }

    if (unreadOnly) {
        queryParams.set("unread", "true")
    }

    const url = `/api/notifications?${queryParams.toString()}`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}

export const getUnreadNotificationsCountService = async () => {
    const url = `/api/notifications/unread`;

    const req = await fetch(url, {
        method: "GET",
    });

    return req.json()
}