import { VacancyApplication } from '@/schemas/vacancy/application/application.schema'
import { ApplicationChatMessage, ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { getApplicationChatMessagesService } from '@/services/client/vacancy.service'
import { useInfiniteQuery } from '@tanstack/react-query'

type useGetApplicationChatMessagesParams = {
    vacancyPublicId: Vacancy['publicId'],
    applicationId: VacancyApplication['id'],
    chatId: ApplicationChatPreview['id']
}

export const useGetApplicationChatMessages = ({ vacancyPublicId, applicationId, chatId }: useGetApplicationChatMessagesParams) => {
    const query = useInfiniteQuery({
        queryKey: ['applicationChatMessages', chatId],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getApplicationChatMessagesService(vacancyPublicId, applicationId, chatId, pageParam)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    const messages: ApplicationChatMessage[] = query.data?.pages.flatMap(page => page.messages) || []

    return {
        ...query,
        messages
    }
}
