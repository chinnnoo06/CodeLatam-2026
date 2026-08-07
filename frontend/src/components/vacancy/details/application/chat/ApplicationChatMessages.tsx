import { Spinner } from '@/components/ui/Spinner'
import { useChatScroll } from '@/hooks/ui/useChatScroll'
import { useGetApplicationChatMessages } from '@/hooks/vacancy/application/chat/useGetApplicationChatMessages'
import { usePollApplicationChatMessages } from '@/hooks/vacancy/application/chat/usePollApplicationChatMessages'
import { VacancyApplication } from '@/schemas/vacancy/application/application.schema'
import { ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { formatDayLabel, isSameDay } from '@/utils/format'
import { ApplicationChatMessageItem } from './ApplicationChatMessageItem'

type ApplicationChatMessagesProps = {
  vacancyPublicId: Vacancy['publicId'],
  applicationId: VacancyApplication['id'],
  chat: {
    id: ApplicationChatPreview['id']
    status: ApplicationChatPreview['status']
  }
}

export const ApplicationChatMessages = ({ vacancyPublicId, applicationId, chat }: ApplicationChatMessagesProps) => {
  const { messages, isLoading, isFetchingNextPage, fetchNextPage, hasNextPage } = useGetApplicationChatMessages({ vacancyPublicId, applicationId, chatId: chat.id })

  // Poll page 1 on an interval and merge new messages into the infinite cache above.
  usePollApplicationChatMessages({ vacancyPublicId, applicationId, chatId: chat.id })

  const { scrollContainerRef, handleScroll } = useChatScroll({
    conversationId: chat.id,
    latestMessageId: messages[0]?.id,
    messagesLength: messages.length,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  })

  return (
    <div ref={scrollContainerRef} onScroll={handleScroll} className="flex-1 overflow-y-auto min-h-0 h-full px-5 py-3">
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
                        <span className="text-[10px] lg:text-xs text-[#262626]/75 font-medium select-none">
                          {formatDayLabel(message.createdAt)}
                        </span>
                        <div className="flex-1 h-px bg-[#262626]/25" />
                      </div>
                    )}

                    <ApplicationChatMessageItem message={message} isGrouped={isGrouped} vacancyPublicId={vacancyPublicId} applicationId={applicationId} chat={chat} />
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
              No hay mensajes aún, se el primero en escribir!
            </div>
          )}
        </>
      )}
    </div >
  )
}