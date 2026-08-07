"use client"

import { usePersistedStatus } from "@/hooks/ui/usePersistedStatus"

export const useNotificationsFilter = () => {
    const unread = usePersistedStatus<"true">({
        paramKey: "unread",
        validValues: ["true"],
        basePath: "/notifications"
    })

    return {
        unreadOnly: unread === "true"
    }
}
