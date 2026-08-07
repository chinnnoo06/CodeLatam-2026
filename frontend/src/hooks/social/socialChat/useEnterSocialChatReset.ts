import { UnreadCount } from '@/schemas/common/common.schema'
import { SocialChat, SocialChatPreview } from '@/schemas/social/socialChat/socialChat.schema'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'

/**
 * Optimistically resets a chat's unread state the moment it is opened, so the
 * chat list and the unread badge update instantly instead of waiting for the
 * network round-trip. The immediate poll in `usePollSocialChatMessages` (which
 * marks the chat as read on the backend) then reconciles the authoritative
 * state. Shared by the messages page and the widget so both behave identically.
 */
export const useEnterSocialChatReset = ({ chatId }: { chatId: SocialChat['id'] }) => {
    const queryClient = useQueryClient()

    useEffect(() => {
        let wasUnread = false

        // Mark this chat's last message as read across every cached list
        // (there is one entry per search term).
        queryClient.setQueriesData<SocialChatPreview[]>(
            { queryKey: ['socialChatsList'] },
            (list) => {
                if (!list) return list

                let mutated = false

                const next = list.map((chat) => {
                    if (chat.id !== chatId) return chat

                    const isUnreadIncoming =
                        !!chat.lastMessage && !chat.lastMessage.isRead && !chat.lastMessage.isAuthor

                    if (!isUnreadIncoming) return chat

                    wasUnread = true
                    mutated = true

                    return { ...chat, lastMessage: { ...chat.lastMessage!, isRead: true } }
                })

                return mutated ? next : list
            }
        )

        // Only decrement the badge if this chat actually had an unread incoming
        // message, so the optimistic count never drifts below the real one.
        if (wasUnread) {
            queryClient.setQueryData<UnreadCount>(
                ['unreadSocialChatsCount'],
                (prev) => (prev ? { count: Math.max(0, prev.count - 1) } : prev)
            )
        }
    }, [chatId, queryClient])
}
