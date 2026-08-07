import { UnreadCount } from '@/schemas/common/common.schema'
import { getUnreadSocialChatsCountService } from '@/services/client/social/socialChat.service'
import { useQuery } from '@tanstack/react-query'

export const useGetUnreadSocialChatsCount = ({ initialData }: { initialData?: UnreadCount }) => {

    const hasInitialData = initialData !== undefined

    const query = useQuery({
        queryKey: ['unreadSocialChatsCount'],
        queryFn: async () => {
            const data = await getUnreadSocialChatsCountService()

            return data
        },
        initialData: hasInitialData ? initialData : undefined,
        initialDataUpdatedAt: hasInitialData ? Date.now() : undefined,
        staleTime: 30 * 1000,
        gcTime: 5 * 60 * 1000,
        refetchInterval: 30 * 1000,
        refetchIntervalInBackground: false,
    })

    return {
        ...query,
        unreadCount: query.data?.count ?? 0,
    }
}
