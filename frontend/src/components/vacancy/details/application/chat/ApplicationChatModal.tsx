"use client"

import { useLockBodyScroll } from '@/hooks/ui/useLockBodyScroll'
import { motion } from "framer-motion"
import { useDraggableModal } from '@/hooks/ui/useDraggableModal'
import { useIsDesktop } from '@/hooks/ui/useIsDesktop'
import { createPortal } from 'react-dom'
import { NonAdminUserRole } from '@/schemas/enums/role.schema'
import { ApplicationChatHeader } from './ApplicationChatHeader'
import { ApplicationChatMessageInput } from './ApplicationChatMessageInput'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { VacancyApplication } from '@/schemas/vacancy/application/application.schema'
import { ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { ApplicationChatMessages } from './ApplicationChatMessages'
import { ApplicationChatStatusBar } from './ApplicationChatStatusBar'

type ApplicationChatModalProps = {
    vacancy: {
        publicId: Vacancy['publicId']
        isAuthor: Vacancy['isAuthor']
    },
    applicationId: VacancyApplication['id'],
    chat: {
        id: ApplicationChatPreview['id']
        status: ApplicationChatPreview['status']
    }
    user: {
        publicId: string
        role: NonAdminUserRole
        name: string,
        userName: string
        profilePhoto: string
    }
    isOpen: boolean
    onClose: () => void
    isModal: boolean
    onCloseModal?: () => void
}

export const ApplicationChatModal = ({ user, vacancy, applicationId, chat, isOpen, onClose, isModal, onCloseModal }: ApplicationChatModalProps) => {
    useLockBodyScroll()
    const { y, controls, handleDrag, handleDragEnd } = useDraggableModal(onClose)
    const isDesktop = useIsDesktop()

    if (typeof window === "undefined") return null

    if (isDesktop === null) return null

    const modalContent = (
        <div className={`fixed inset-0 z-100 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} onClick={onClose}>

            <div className={`absolute inset-0 backdrop-blur-sm transition-opacity duration-300 ${isModal ? 'bg-black/20' : 'bg-black/40'} 
                ${isOpen ? 'opacity-100' : 'opacity-0'}`} />

            <div className="flex lg:items-center lg:justify-center w-full h-full">

                {isDesktop ? (
                    <div className={`relative max-w-2xl w-full rounded-lg shadow-lg bg-white transition-all duration-300 ease-out origin-center
                        ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}

                        onClick={(e) => e.stopPropagation()}
                    >
                        <ApplicationChatHeader user={user} onClose={onClose} onCloseModal={onCloseModal} />

                        {vacancy.isAuthor && (
                            <ApplicationChatStatusBar vacancyPublicId={vacancy.publicId} applicationId={applicationId} chat={{
                                id: chat.id,
                                status: chat.status
                            }} />
                        )}

                        <div className="h-[50vh] flex flex-col">
                            <ApplicationChatMessages vacancyPublicId={vacancy.publicId} applicationId={applicationId} chat={{
                                id: chat.id,
                                status: chat.status
                            }} />
                        </div>

                        <ApplicationChatMessageInput vacancyPublicId={vacancy.publicId} applicationId={applicationId} chat={{
                            id: chat.id,
                            status: chat.status
                        }} />
                    </div>
                ) : (
                    <motion.div
                        drag="y"
                        dragControls={controls}
                        dragListener={false}
                        dragConstraints={{ top: 0, bottom: 0 }}
                        style={{ y }}
                        onDrag={handleDrag}
                        onDragEnd={handleDragEnd}
                        className={`relative w-full h-[75dvh] bg-white border border-[#262626]/25 flex flex-col rounded-t-2xl mt-auto shadow-2xl
                        transition-transform duration-300 ease-out ${isOpen ? "translate-y-0" : "translate-y-full"}`}
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="flex justify-center pt-2 cursor-grab active:cursor-grabbing" onPointerDown={(e) => controls.start(e)}>
                            <div className="w-10 h-1 bg-[#262626]/50 rounded-full" />
                        </div>

                        <ApplicationChatHeader user={user} onClose={onClose} onCloseModal={onCloseModal} />

                        <div className="flex-1 min-h-0">
                            <ApplicationChatMessages vacancyPublicId={vacancy.publicId} applicationId={applicationId} chat={{
                                id: chat.id,
                                status: chat.status
                            }} />
                        </div>

                        <ApplicationChatMessageInput vacancyPublicId={vacancy.publicId} applicationId={applicationId} chat={{
                            id: chat.id,
                            status: chat.status
                        }} />
                    </motion.div>
                )}
            </div>
        </div>
    )

    return createPortal(
        modalContent,
        document.body
    )
}