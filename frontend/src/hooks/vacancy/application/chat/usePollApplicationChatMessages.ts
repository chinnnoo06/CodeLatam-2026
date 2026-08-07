import { VacancyApplication } from '@/schemas/vacancy/application/application.schema'
import { ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { ApplicationChatMessagesResponse } from '@/schemas/vacancy/application/chat/applicationChat.response.schema'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { getApplicationChatMessagesService } from '@/services/client/vacancy.service'
import { InfiniteData, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

type usePollApplicationChatMessagesParams = {
    vacancyPublicId: Vacancy['publicId'],
    applicationId: VacancyApplication['id'],
    chatId: ApplicationChatPreview['id'],
    enabled?: boolean
}

type ChatInfiniteData = InfiniteData<ApplicationChatMessagesResponse, number | null>

export const usePollApplicationChatMessages = ({ vacancyPublicId, applicationId, chatId, enabled = true }: usePollApplicationChatMessagesParams) => {
    const queryClient = useQueryClient()

    const [pollReady, setPollReady] = useState(false)

    useEffect(() => {
        setPollReady(false)
        const timeout = setTimeout(() => setPollReady(true), 5000)
        return () => clearTimeout(timeout)
    }, [chatId, 5000])

    const query = useQuery({
        queryKey: ['applicationChatMessagesLatest', chatId],
        queryFn: () => getApplicationChatMessagesService(vacancyPublicId, applicationId, chatId, null),
        refetchInterval: 5000,
        refetchIntervalInBackground: false,
        enabled: enabled && pollReady,
        staleTime: 0,
        gcTime: 0
    })

    const latest = query.data

    useEffect(() => {
        if (!latest) return

        queryClient.setQueryData<ChatInfiniteData>(
            ['applicationChatMessages', chatId],
            (old) => {
                if (!old || old.pages.length === 0) return old

                const pollMessages = latest.messages // newest-first
                const pollById = new Map(pollMessages.map((message) => [message.id, message]))

                const pollWindowFloorId = pollMessages.length
                    ? Math.min(...pollMessages.map((message) => message.id))
                    : null

                let changed = false

                const reconciledPages = old.pages.map((page) => {
                    const messages = page.messages.flatMap((message) => {
                        const fresh = pollById.get(message.id)

                        if (fresh) {
                            // Still exists — replace if any visible field changed
                            // (isRead flips, or content edited / soft-deleted).
                            if (fresh.isRead !== message.isRead || fresh.content !== message.content) {
                                changed = true
                                return [fresh]
                            }
                            return [message]
                        }

                        // Missing from the poll but inside its window → deleted.
                        if (pollWindowFloorId !== null && message.id >= pollWindowFloorId) {
                            changed = true
                            return []
                        }

                        // Older than the poll window — out of scope, keep as-is.
                        return [message]
                    })

                    return { ...page, messages }
                })

                // Prepend brand-new messages (in poll, absent from cache), deduplicated by id.
                const cachedIds = new Set(old.pages.flatMap((page) => page.messages.map((m) => m.id)))
                const newMessages = pollMessages.filter((message) => !cachedIds.has(message.id))

                if (!changed && newMessages.length === 0) return old

                const [firstPage, ...restPages] = reconciledPages
                if (!firstPage) return old

                const mergedFirstPage: ApplicationChatMessagesResponse = {
                    ...firstPage,
                    messages: [...newMessages, ...firstPage.messages] // keep newest-first ordering
                }

                return { ...old, pages: [mergedFirstPage, ...restPages] }
            }
        )
    }, [latest, chatId, queryClient])

    return query
}