"use client"

import { ModalTrigger } from "@/components/ui/ModalTrigger"
import { ApplicationChatModal } from "./ApplicationChatModal"
import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline"
import { primaryButton } from "@/utils/styles/button"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema"
import { ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema"

type CompanyChatButtonProps = {
    vacancy: {
        publicId: Vacancy['publicId']
        isAuthor: Vacancy['isAuthor']
    },
    application: {
        id: VacancyApplication['id']
        candidate: VacancyApplication['candidate']
        chatPreview: {
            id: ApplicationChatPreview['id']
            status: ApplicationChatPreview['status']
            hasUnreadMessages: ApplicationChatPreview['hasUnreadMessages']
        }
    }
    onOpen: () => void
    isModal: boolean
    onCloseModal?: () => void
}

export const CompanyChatButton = ({ vacancy, application, onOpen, isModal, onCloseModal }: CompanyChatButtonProps) => {
    return (
        <ModalTrigger
            renderTrigger={(openModal) => (
                <button
                    type="button"
                    onClick={() => { onOpen(); openModal() }}
                    className={`${primaryButton} flex gap-2 relative`}
                >
                    <ChatBubbleLeftRightIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                    Mensajes
                    {application.chatPreview.hasUnreadMessages && (
                        <span className="absolute -top-1 right-0.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    )}
                </button>
            )}
        >
            {(onClose, isOpen) => (
                <ApplicationChatModal
                    user={{
                        publicId: application.candidate.user.publicId,
                        role: application.candidate.user.role,
                        name: application.candidate.name,
                        userName: application.candidate.user.userName,
                        profilePhoto: application.candidate.user.profilePhoto,
                    }}
                    vacancy={{
                        publicId: vacancy.publicId,
                        isAuthor: vacancy.isAuthor
                    }}
                    applicationId={application.id}
                    chat={application.chatPreview}
                    isOpen={isOpen}
                    onClose={() => { onClose() }}
                    isModal={isModal}
                    onCloseModal={onCloseModal}
                />
            )}
        </ModalTrigger>
    )
}
