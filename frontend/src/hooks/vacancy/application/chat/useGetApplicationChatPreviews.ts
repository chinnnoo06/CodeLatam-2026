import { VacancyApplicationPreview } from "@/schemas/vacancy/application/application.schema"
import { getApplicationChatPreviewsService } from "@/services/client/vacancy.service"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useMemo } from "react"

type useGetApplicationChatPreviewsParams = {
    vacancyPublicId: string,
    applicationIds: VacancyApplicationPreview['id'][],
}

export const useGetApplicationChatPreviews = ({ vacancyPublicId, applicationIds }: useGetApplicationChatPreviewsParams) => {
    const queryClient = useQueryClient()

    const query = useQuery({
        queryKey: ['chatPreviews', vacancyPublicId, [...(applicationIds ?? [])].sort().join(',')],
        queryFn: async () => {
            const data = await getApplicationChatPreviewsService(vacancyPublicId, applicationIds)

            return data
        },
        enabled: applicationIds.length > 0,
        staleTime: 30 * 1000,
        gcTime: 30 * 1000,
        refetchInterval: () => {
            if (!applicationIds?.length) return false

            if (typeof document !== "undefined" && document.hidden) return false

            return 30 * 1000
        },
    })

    const unreadMap = useMemo(() => {
        return new Map(
            (query.data ?? []).map((item) => [
                item.vacancyApplicationId,
                item.hasUnreadMessages,
            ])
        )
    }, [query.data])

    const statusMap = useMemo(() => {
        return new Map(
            (query.data ?? []).map((item) => [
                item.vacancyApplicationId,
                item.status,
            ])
        )
    }, [query.data])

    const markAsRead = (chatId: number) => {
        queryClient.setQueryData(
            ['chatPreviews', vacancyPublicId, [...applicationIds].sort().join(',')],
            (old: typeof query.data) => {
                if (!old) return old
                return old.map(item =>
                    item.id === chatId
                        ? { ...item, hasUnreadMessages: false }
                        : item
                )
            }
        )
    }

    return {
        ...query,
        unreadMap,
        statusMap,
        markAsRead
    }
}
