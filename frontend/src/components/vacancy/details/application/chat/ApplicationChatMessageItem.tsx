import { ApplicationChatMessage, ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { CheckIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/outline'
import { formatTimeHHMM } from '@/utils/format'
import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { VacancyApplication } from '@/schemas/vacancy/application/application.schema'
import { ApplicationMessageOptionsModal } from './ApplicationMessageOptionsModal'

type ApplicationChatMessageItemProps = {
    message: ApplicationChatMessage
    isGrouped: boolean
    vacancyPublicId: Vacancy['publicId'],
    applicationId: VacancyApplication['id'],
    chat: {
        id: ApplicationChatPreview['id']
        status: ApplicationChatPreview['status']
    }
}

export const ApplicationChatMessageItem = ({ message, isGrouped, vacancyPublicId, applicationId, chat }: ApplicationChatMessageItemProps) => {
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
                                <ApplicationMessageOptionsModal message={{
                                    id: message.id,
                                    isAuthor: message.isAuthor,
                                    content: message.content
                                }} vacancyPublicId={vacancyPublicId} applicationId={applicationId} chat={chat} isOpen={isOpen} onClose={onClose} />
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
                    <span className="text-[10px] lg:text-xs text-[#262626]/75 select-none">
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
