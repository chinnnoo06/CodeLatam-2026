'use client'

import { ConfirmationModal } from '@/components/ui/ConfirmationModal'
import { useSocialChat } from '@/hooks/social/socialChat/useSocialChat'
import { useRouter } from '@/lib/I18n/navigation'
import { SocialChat } from '@/schemas/social/socialChat/socialChat.schema'
import { modalOptionsButton } from '@/utils/styles/button'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'react-toastify'

type SocialMessageOptionsProps = {
    chatId: SocialChat['id']
    isOpen: boolean
    onClose: () => void
}

export const SocialChatOptionsModal = ({ chatId, isOpen, onClose }: SocialMessageOptionsProps) => {
    const router = useRouter()
    const [view, setView] = useState<"options" | "confirm">("options")

    const { deleteChat } = useSocialChat({ chatId })

    useEffect(() => {
        if (deleteChat.error) toast.error(deleteChat.error)
    }, [deleteChat.error])

    useEffect(() => {
        if (deleteChat.success) {
            toast.success(deleteChat.success, { className: "toast-success" })
            router.push('/messages')
        }
    }, [deleteChat.success])

    if (typeof window === "undefined") return null

    const modalContent = (
        <>
            {view === "options" && (
                <div
                    className={`fixed inset-0 z-100 flex items-center justify-center backdrop-blur-sm px-5 transition-all duration-300 
                          bg-black/40 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={onClose}
                >
                    <div className={`relative max-w-lg w-full bg-white rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-out origin-center
                                      ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col">
                            <button className={`${modalOptionsButton} text-red-600/75`} onClick={() => setView("confirm")}>
                                Eliminar Conversación
                            </button>
                            <div className="border-t border-[#262626]/25" />
                            <button className={modalOptionsButton}>
                                Reportar Conversación
                            </button>
                            <div className="border-t border-[#262626]/25" />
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
                    description='¿Quieres eliminar esta conversación?'
                    onClose={() => setView("options")}
                    onConfirm={async () => {
                        await deleteChat.handleDeleteChat()
                        onClose()
                    }}
                    overModal={false}
                />
            )}
        </>
    )

    return createPortal(
        modalContent,
        document.body
    )
}
