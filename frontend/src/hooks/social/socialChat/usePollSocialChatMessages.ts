import { InfiniteData, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { SocialChat } from '@/schemas/social/socialChat/socialChat.schema'
import { SocialChatMessagesResponse } from '@/schemas/social/socialChat/socialChat.response.schema'
import { getSocialChatMessagesService } from '@/services/client/social/socialChat.service'

type ChatInfiniteData = InfiniteData<SocialChatMessagesResponse, number | null>

export const usePollSocialChatMessages = ({ chatId }: { chatId: SocialChat['id'] }) => {
    const queryClient = useQueryClient()

    // Fetch page 1 immediately on entering the chat (this GET also marks the
    // chat as read on the backend), then keep polling for live updates.
    const query = useQuery({
        queryKey: ['socialChatMessagesLatest', chatId],
        queryFn: () => getSocialChatMessagesService(chatId, null),
        refetchInterval: 5000,
        refetchIntervalInBackground: false,
        staleTime: 0,
        gcTime: 0
    })

    const latest = query.data

    useEffect(() => {
        if (!latest) return

        queryClient.setQueryData<ChatInfiniteData>(
            ['socialChatMessages', chatId],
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
                
                const mergedFirstPage: SocialChatMessagesResponse = {
                    ...firstPage,
                    messages: [...newMessages, ...firstPage.messages] // keep newest-first ordering
                }

                return { ...old, pages: [mergedFirstPage, ...restPages] }
            }
        )

        // The poll's GET marked this chat as read on the backend, so keep the
        // list and the unread badge reconciled with the messages we just pulled.
        queryClient.invalidateQueries({ queryKey: ['socialChatsList'] })
        queryClient.invalidateQueries({ queryKey: ['unreadSocialChatsCount'] })
    }, [latest, chatId, queryClient])

    return query
}