import { UnreadCount } from '@/schemas/common/common.schema'
import { getUnreadNotificationsCountService } from '@/services/client/social/notification.service'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'

export const useGetUnreadNotificationsCount = ({ initialData }: { initialData?: UnreadCount }) => {

    const queryClient = useQueryClient()

    const hasInitialData = initialData !== undefined

    const query = useQuery({
        queryKey: ['unreadNotificationsCount'],
        queryFn: async () => {
            const data = await getUnreadNotificationsCountService()

            return data
        },
        initialData: hasInitialData ? initialData : undefined,
        initialDataUpdatedAt: hasInitialData ? Date.now() : undefined,
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        refetchInterval: 60 * 1000,
        refetchIntervalInBackground: false,
    })

    const unreadCount = query.data?.count ?? 0

    const previousCountRef = useRef<number | null>(null)

    // El contador es el detector de "llegó algo nuevo": la lista no hace poll,
    // así que cuando este valor sube se marca stale sin traerla todavía.
    useEffect(() => {
        if (query.data === undefined) return

        const previousCount = previousCountRef.current

        previousCountRef.current = unreadCount

        if (previousCount === null || unreadCount <= previousCount) return

        queryClient.invalidateQueries({ queryKey: ['notifications'], refetchType: 'none' })
    }, [unreadCount, query.data, queryClient])

    return {
        ...query,
        unreadCount,
    }
}
