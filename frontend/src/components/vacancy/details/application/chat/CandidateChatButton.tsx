import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline'
import { primaryButton } from '@/utils/styles/button'
import { useGetApplicationChatPreview } from '@/hooks/vacancy/application/chat/useGetApplicationChatPreview'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { ApplicationChatModal } from './ApplicationChatModal'
import { ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { useState } from 'react'

type CandidateChatButtonProps = {
    companyOwner: Vacancy['company']
    applicationId: number
    vacancy: {
        publicId: Vacancy['publicId']
        isAuthor: Vacancy['isAuthor']
    },
    chat: {
        id: ApplicationChatPreview['id']
        status: ApplicationChatPreview['status'],
        hasUnreadMessages: ApplicationChatPreview['hasUnreadMessages']
    }
    isModal: boolean
    onCloseModal?: () => void
}

export const CandidateChatButton = ({ companyOwner, vacancy, applicationId, chat, isModal, onCloseModal }: CandidateChatButtonProps) => {
    const [isChatOpen, setIsChatOpen] = useState(false)
    const { hasUnreadMessages, chatStatus, refetch } = useGetApplicationChatPreview({
        vacancyPublicId: vacancy.publicId,
        applicationId,
        isChatOpen,
        chatStatus: chat.status,
        initialPreview: {
            hasUnreadMessages: chat.hasUnreadMessages,
            status: chat.status
        }
    })
    const handleOpenChat = () => setIsChatOpen(true)

    const handleCloseChat = () => {
        setIsChatOpen(false)
        refetch()
    }

    return (
        <ModalTrigger
            renderTrigger={(onOpen) => (
                <button
                    type="button"
                    onClick={() => { onOpen(); handleOpenChat() }}
                    className={`${primaryButton} flex gap-2 relative`}
                >
                    <ChatBubbleLeftRightIcon className='w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2' />
                    Mensajes

                    {hasUnreadMessages && (
                        <span className="absolute -top-1 right-0.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    )}
                </button>
            )}
        >
            {(onClose, isOpen) => (
                <ApplicationChatModal user={{
                    publicId: companyOwner.user.publicId,
                    role: companyOwner.user.role,
                    name: companyOwner.name,
                    userName: companyOwner.user.userName,
                    profilePhoto: companyOwner.user.profilePhoto,
                }}
                    vacancy={{
                        publicId: vacancy.publicId,
                        isAuthor: vacancy.isAuthor
                    }}
                    applicationId={applicationId}
                    chat={{
                        id: chat.id,
                        status: chatStatus
                    }}
                    isOpen={isOpen} onClose={() => { onClose(); handleCloseChat() }} isModal={isModal} onCloseModal={onCloseModal} />
            )}
        </ModalTrigger>

    )
}