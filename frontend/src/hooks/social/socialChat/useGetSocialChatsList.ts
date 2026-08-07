import { SocialChatPreview } from '@/schemas/social/socialChat/socialChat.schema'
import { getSocialChatsListService } from '@/services/client/social/socialChat.service'
import { useQuery } from '@tanstack/react-query'

type useGetSocialChatsListParams = {
    initialData?: SocialChatPreview[]
    searchTerm: string,
}
export const useGetSocialChatsList = ({ initialData, searchTerm }: useGetSocialChatsListParams) => {
    const isSearching = searchTerm.trim().length > 0

    const hasInitialData = !isSearching && initialData !== undefined

    const query = useQuery({
        queryKey: ['socialChatsList', searchTerm],
        queryFn: async () => {
            const data = await getSocialChatsListService(searchTerm)
            return data
        },
        initialData: hasInitialData ? initialData : undefined,
        initialDataUpdatedAt: hasInitialData ? Date.now() : undefined,
        staleTime: 5 * 1000,
        gcTime: 5 * 60 * 1000,
        refetchInterval: 5 * 1000,
        refetchIntervalInBackground: false,
    })

    return {
        ...query,
        socialChatsList: query.data ?? [],
    }
}
