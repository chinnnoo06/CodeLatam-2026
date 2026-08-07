import { Notification } from "@/schemas/social/notification/notification.schema"
import { getNotificationsService } from "@/services/client/social/notification.service"
import { useInfiniteQuery } from "@tanstack/react-query"

type UseGetNotificationsParams = {
    unreadOnly: boolean
}

export const useGetNotifications = ({ unreadOnly }: UseGetNotificationsParams) => {

    const query = useInfiniteQuery({
        queryKey: ['notifications', unreadOnly],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getNotificationsService(pageParam, unreadOnly)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 2.5 * 60 * 1000,
        gcTime: 5 * 60 * 1000
    })

    const notifications: Notification[] = query.data?.pages.flatMap(page => page.notifications) || []

    return {
        ...query,
        notifications
    }
}
