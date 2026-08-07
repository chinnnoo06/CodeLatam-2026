"use client"

import { Spinner } from "@/components/ui/Spinner"
import { useEnterSocialChatReset } from "@/hooks/social/socialChat/useEnterSocialChatReset"
import { useGetSocialChatMessages } from "@/hooks/social/socialChat/useGetSocialChatMessages"
import { usePollSocialChatMessages } from "@/hooks/social/socialChat/usePollSocialChatMessages"
import { useChatScroll } from "@/hooks/ui/useChatScroll"
import { SocialChat } from "@/schemas/social/socialChat/socialChat.schema"
import { formatDayLabel, isSameDay } from "@/utils/format"
import { SocialChatMessagesItem } from "./SocialChatMessagesItem"

type SocialChatMessagesProps = {
  chatId: SocialChat['id']
  isWidget?: boolean
}

export const SocialChatMessages = ({ chatId, isWidget = false }: SocialChatMessagesProps) => {
  const { messages, isLoading, isFetchingNextPage, fetchNextPage, hasNextPage } = useGetSocialChatMessages({ chatId })

  // Instantly clear this chat's unread state (list + badge) on open.
  useEnterSocialChatReset({ chatId })

  // Poll page 1 on an interval and merge new messages into the infinite cache
  // above. The first poll fires immediately on open: it marks the chat as read
  // on the backend and reconciles the list + unread badge.
  usePollSocialChatMessages({ chatId })

  const { scrollContainerRef, handleScroll } = useChatScroll({
    conversationId: chatId,
    latestMessageId: messages[0]?.id,
    messagesLength: messages.length,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  })

  return (
    <div ref={scrollContainerRef} onScroll={handleScroll} className={`flex-1 overflow-y-auto min-h-0 h-full py-3 ${isWidget ? 'px-2.5' : 'px-5'}`}>
      {isFetchingNextPage && (
        <div className="flex justify-center pb-3">
          <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" />
        </div>
      )}

      {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
        <>
          {messages.length ? (
            <div className="flex flex-col">
              {[...messages].reverse().map((message, index, reversed) => {
                const prev = reversed[index - 1]
                const showDayDivider = !prev || !isSameDay(prev.createdAt, message.createdAt)
                const isGrouped = !!prev && prev.isAuthor === message.isAuthor && !showDayDivider

                return (
                  <div key={message.id}>
                    {showDayDivider && (
                      <div className="flex items-center gap-3 my-5">
                        <div className="flex-1 h-px bg-[#262626]/25" />
                        <span className="text-[10px] lg:text-xs font-medium select-none text-[#262626]/75">
                          {formatDayLabel(message.createdAt)}
                        </span>
                        <div className="flex-1 h-px bg-[#262626]/25" />
                      </div>
                    )}

                    <SocialChatMessagesItem message={message} isGrouped={isGrouped} chatId={chatId} />
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="h-full flex justify-center items-center text-xs lg:text-sm py-5 text-[#262626]/75">
              No hay mensajes aún, se el primero en escribir!
            </div>
          )}
        </>
      )}
    </div >
  )
}
