import { useEffect, useLayoutEffect, useRef } from "react"

type useChatScrollParams = {
    conversationId: string | number
    latestMessageId: string | number | undefined
    messagesLength: number
    hasNextPage: boolean
    isFetchingNextPage: boolean
    fetchNextPage: () => void
}

export const useChatScroll = ({ conversationId, latestMessageId, messagesLength, hasNextPage, isFetchingNextPage, fetchNextPage }: useChatScrollParams) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const isAtBottomRef = useRef(true)
    const prevConversationIdRef = useRef(conversationId)

    useLayoutEffect(() => {
        const el = scrollContainerRef.current
        if (!el) return

        const conversationChanged = prevConversationIdRef.current !== conversationId
        prevConversationIdRef.current = conversationId

        if (conversationChanged) isAtBottomRef.current = true

        if (conversationChanged || isAtBottomRef.current) {
            el.scrollTop = el.scrollHeight
        }
    }, [latestMessageId, conversationId])

    useEffect(() => {
        const container = scrollContainerRef.current
        if (!container) return

        const hasScroll = container.scrollHeight > container.clientHeight

        if (!hasScroll && hasNextPage && !isFetchingNextPage) {
            fetchNextPage()
        }
    }, [messagesLength, hasNextPage, isFetchingNextPage, fetchNextPage])

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget

        isAtBottomRef.current = scrollTop + clientHeight >= scrollHeight - 80

        if (!hasNextPage || isFetchingNextPage) return

        if (scrollTop <= 50) fetchNextPage()
    }

    return {
        scrollContainerRef,
        handleScroll,
    }
}
