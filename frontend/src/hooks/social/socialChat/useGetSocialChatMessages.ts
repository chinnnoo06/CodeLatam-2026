import { SocialChat, SocialChatMessage } from '@/schemas/social/socialChat/socialChat.schema'
import { getSocialChatMessagesService } from '@/services/client/social/socialChat.service'
import { useInfiniteQuery } from '@tanstack/react-query'

export const useGetSocialChatMessages = ({ chatId }: { chatId: SocialChat['id'] }) => {
    const query = useInfiniteQuery({
        queryKey: ['socialChatMessages', chatId],
        initialPageParam: null as number | null,
        queryFn: ({ pageParam }) => getSocialChatMessagesService(chatId, pageParam),
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    const messages: SocialChatMessage[] = query.data?.pages.flatMap(page => page.messages) || []

    return {
        ...query,
        messages
    }
}
