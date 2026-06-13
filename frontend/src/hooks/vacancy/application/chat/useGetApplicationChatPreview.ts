import { VacancyApplicationPreview } from "@/schemas/vacancy/application/application.schema"
import { ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema"
import { getApplicationChatPreviewService } from "@/services/client/vacancy.service"
import { useQuery } from "@tanstack/react-query"

type useGetApplicationChatPreviewParams = {
    vacancyPublicId: string,
    applicationId: VacancyApplicationPreview['id'],
    isChatOpen: boolean
    chatStatus: ApplicationChatPreview['status'] 
}

export const useGetApplicationChatPreview = ({ vacancyPublicId, applicationId, isChatOpen, chatStatus }: useGetApplicationChatPreviewParams) => {
    const query = useQuery({
        queryKey: ['chatPreview', vacancyPublicId, applicationId],
        queryFn: async () => {
            const data = await getApplicationChatPreviewService(vacancyPublicId, applicationId)

            return data
        },
        staleTime: 30 * 1000,
        gcTime: 30 * 1000,
        refetchInterval: () => {
            if (isChatOpen) return false
            if (chatStatus === 'inactive') return false

            if (typeof document !== "undefined" && document.hidden) return false

            return 30 * 1000
        },
    })

    return {
        ...query,
        unreadFromServer: query.data?.hasUnreadMessages,
        chatStatusFromServer: query.data?.status,
    }
}
