import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { SocialChat, SocialChatMessage } from '@/schemas/social/socialChat/socialChat.schema'
import { formatTimeHHMM } from '@/utils/format'
import { CheckIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/outline'
import { SocialMessageOptionsModal } from './SocialMessageOptionsModal'

type SocialChatMessagesItemProps = {
    message: SocialChatMessage
    isGrouped: boolean
    chatId: SocialChat['id']
}

export const SocialChatMessagesItem = ({ message, isGrouped, chatId }: SocialChatMessagesItemProps) => {
    return (
        <div className={`flex items-center gap-2 ${message.isAuthor ? 'justify-end' : 'justify-start'} ${isGrouped ? 'mt-1' : 'mt-3'}`}>

            <div className={`group flex flex-col max-w-[72%] ${message.isAuthor ? 'items-end' : 'items-start'}`}>
                <div className='flex gap-2 w-full items-center'>
                    <div className={`w-4 lg:w-4.5 shrink-0 ${message.isAuthor ? 'order-first' : 'order-last'}`}>
                        <ModalTrigger
                            renderTrigger={(onOpen) => (
                                <div className={`w-4 lg:w-4.5 shrink-0 ${message.isAuthor ? 'order-first' : 'order-last'}`}>
                                    <button onClick={onOpen}
                                        className="hidden group-hover:block text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                                    >
                                        <EllipsisHorizontalIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
                                    </button>
                                </div>
                            )}
                        >
                            {(onClose, isOpen) => (
                                <SocialMessageOptionsModal message={{
                                    id: message.id,
                                    isAuthor: message.isAuthor,
                                    content: message.content
                                }} chatId={chatId} isOpen={isOpen} onClose={onClose} />
                            )}
                        </ModalTrigger>
                    </div>

                    <div className={`px-3.5 py-2 text-xs lg:text-sm leading-relaxed wrap-break-words whitespace-pre-wrap rounded-2xl
                        ${message.isAuthor
                            ? 'bg-[#262626] text-white rounded-br-sm'
                            : 'bg-[#262626]/10 text-[#262626] rounded-bl-sm'
                        }`}
                    >
                        {message.content}
                    </div>
                </div>

                <div className={`flex items-center gap-1 mt-1 px-1 ${message.isAuthor ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-[10px] lg:text-xs select-none text-[#262626]/75">
                        {formatTimeHHMM(message.createdAt)}
                    </span>
                    {message.isAuthor && (
                        <CheckIcon className={`h-3 w-3 lg:w-3.5 lg:h-3.5 stroke-2 ${message.isRead ? 'text-[#F2A922]' : 'text-[#262626]/75'}`} />
                    )}
                </div>
            </div>
        </div>
    )
}
