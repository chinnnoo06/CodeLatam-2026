"use client"

import { EllipsisHorizontalIcon } from "@heroicons/react/24/outline"
import { ModalTrigger } from "../ui/ModalTrigger"
import { NotificationsOptionsModal } from "./NotificationsOptionsModal"

export const NotificationsOptionsTrigger = () => {
    return (
        <ModalTrigger
            renderTrigger={(onOpen) => (
                <button
                    onClick={onOpen}
                    aria-label="Opciones de notificaciones"
                    className="text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                >
                    <EllipsisHorizontalIcon className="w-5 h-5 lg:w-6 lg:h-6" />
                </button>
            )}
        >
            {(onClose, isOpen) => (
                <NotificationsOptionsModal isOpen={isOpen} onClose={onClose} />
            )}
        </ModalTrigger>
    )
}
