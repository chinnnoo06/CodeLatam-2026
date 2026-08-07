'use client'

import { ConfirmationModal } from '@/components/ui/ConfirmationModal'
import { useApplicationChat } from '@/hooks/vacancy/application/chat/useApplicationChat'
import { VacancyApplication } from '@/schemas/vacancy/application/application.schema'
import { ApplicationChatMessage, ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { modalOptionsButton } from '@/utils/styles/button'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'react-toastify'

type ApplicationMessageOptionsModalProps = {
    message: {
        id: ApplicationChatMessage['id']
        isAuthor: ApplicationChatMessage['isAuthor']
        content: ApplicationChatMessage['content']
    }
    vacancyPublicId: Vacancy['publicId'],
    applicationId: VacancyApplication['id'],
    chat: {
        id: ApplicationChatPreview['id']
        status: ApplicationChatPreview['status']
    }
    isOpen: boolean
    onClose: () => void
}

export const ApplicationMessageOptionsModal = ({ message, vacancyPublicId, applicationId, chat, isOpen, onClose }: ApplicationMessageOptionsModalProps) => {
    const [view, setView] = useState<"options" | "confirm">("options")

    const { deleteMessage } = useApplicationChat({ vacancyPublicId, applicationId, chatId: chat.id })

    const handleCopy = () => {
        navigator.clipboard.writeText(message.content)
        toast.success("Mensaje copiado correctamente", { className: "toast-success" })
        onClose()
    }

    useEffect(() => {
        if (deleteMessage.error) toast.error(deleteMessage.error)
        if (deleteMessage.success) toast.success(deleteMessage.success, { className: "toast-success" })
    }, [deleteMessage.error, deleteMessage.success])

    if (typeof window === "undefined") return null

    const modalContent = (
        <>
            {view === "options" && (
                <div
                    className={`fixed inset-0 z-100 flex items-center justify-center backdrop-blur-sm px-5 transition-all duration-300 
                          bg-black/20 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={onClose}
                >
                    <div className={`relative max-w-lg w-full bg-white rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-out origin-center
                                      ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col">
                            <button className={modalOptionsButton} onClick={handleCopy}>
                                Copiar
                            </button>
                            <div className="border-t border-[#262626]/25" />

                            {message.isAuthor ? (
                                <>
                                    <button className={`${modalOptionsButton} text-red-600/75`} onClick={() => setView("confirm")} disabled={chat.status === "inactive"}>
                                        Eliminar Mensaje
                                    </button>
                                    <div className="border-t border-[#262626]/25" />
                                </>
                            ) : (
                                <>
                                    <button className={modalOptionsButton}>
                                        Reportar Mensaje
                                    </button>
                                    <div className="border-t border-[#262626]/25" />
                                </>
                            )}
                            <button
                                onClick={onClose}
                                className={modalOptionsButton}
                            >
                                Cancelar
                            </button>

                        </div>
                    </div>
                </div>
            )}

            {view === "confirm" && (
                <ConfirmationModal
                    title="Confirmar Acción"
                    description='¿Quieres eliminar este mensaje?'
                    onClose={() => setView("options")}
                    onConfirm={async () => {
                        await deleteMessage.handleDeleteMessage(message.id)
                        onClose()
                    }}
                    overModal={true}
                />
            )}
        </>
    )

    return createPortal(
        modalContent,
        document.body
    )
}
