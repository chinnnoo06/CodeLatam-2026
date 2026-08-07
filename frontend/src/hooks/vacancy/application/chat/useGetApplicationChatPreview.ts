import { VacancyApplicationPreview } from "@/schemas/vacancy/application/application.schema"
import { ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema"
import { getApplicationChatPreviewService } from "@/services/client/vacancy.service"
import { useQuery } from "@tanstack/react-query"

type useGetApplicationChatPreviewParams = {
    vacancyPublicId: string,
    applicationId: VacancyApplicationPreview['id'],
    isChatOpen: boolean
    chatStatus: ApplicationChatPreview['status']
    initialPreview: {
        hasUnreadMessages: ApplicationChatPreview['hasUnreadMessages']
        status: ApplicationChatPreview['status']
    }
}

export const useGetApplicationChatPreview = ({ vacancyPublicId, applicationId, isChatOpen, chatStatus, initialPreview }: useGetApplicationChatPreviewParams) => {
    const query = useQuery({
        queryKey: ['chatPreview', vacancyPublicId, applicationId],
        queryFn: () => getApplicationChatPreviewService(vacancyPublicId, applicationId),
        initialData: initialPreview,
        initialDataUpdatedAt: Date.now(),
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
        hasUnreadMessages: query.data.hasUnreadMessages,
        chatStatus: query.data.status,
    }
}