"use client"

import { useEffect } from "react"
import { toast } from "react-toastify"
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll"
import { useNotification } from "@/hooks/social/notification/useNotification"
import { modalOptionsButton } from "@/utils/styles/button"
import { Link } from "@/lib/I18n/navigation"
import { useNotificationsFilter } from "@/hooks/social/notification/useNotificationsFilter"

type NotificationsOptionsModalProps = {
    isOpen: boolean
    onClose: () => void
}

export const NotificationsOptionsModal = ({ isOpen, onClose }: NotificationsOptionsModalProps) => {
    useLockBodyScroll()

    const { unreadOnly } = useNotificationsFilter()

    const { markAllNotificationsAsRead } = useNotification({ unreadOnly })

    useEffect(() => {
        if (markAllNotificationsAsRead.error) toast.error(markAllNotificationsAsRead.error)
    }, [markAllNotificationsAsRead.error])

    useEffect(() => {
        if (markAllNotificationsAsRead.success) {
            toast.success(markAllNotificationsAsRead.success, { className: "toast-success" })
        }
    }, [markAllNotificationsAsRead.success])

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center px-5 backdrop-blur-sm transition-opacity duration-300 bg-black/40
                       ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onClose}>

            <div className={`relative max-w-lg w-full bg-white rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-out origin-center
                            ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-col">
                    <button
                        className={modalOptionsButton}
                        disabled={markAllNotificationsAsRead.loading}
                        onClick={async () => {
                            await markAllNotificationsAsRead.handleMarkAllNotificationsAsRead()
                            onClose()
                        }}
                    >
                        Marcar Todas Como Leídas
                    </button>

                    <div className="border-t border-[#262626]/25" />

                    <Link href="/settings/notifications" className={modalOptionsButton}>
                        Configuración de Notificaciones
                    </Link>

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
    )
}
