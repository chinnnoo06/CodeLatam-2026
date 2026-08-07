"use client"

import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll"
import { primaryButton, secondaryButton } from "@/utils/styles/button"
import { createPortal } from "react-dom"

type ConfirmationModalProps = {
    title: string
    description: string
    isOpen?: boolean
    onClose: () => void
    onConfirm: () => void
    confirmText?: string
    cancelText?: string,
    loading?: boolean,
    overModal?: boolean
}

export const ConfirmationModal = ({
    title,
    description,
    isOpen,
    onClose,
    onConfirm,
    confirmText = "Continuar",
    cancelText = "Cancelar",
    loading = false,
    overModal = false
}: ConfirmationModalProps) => {
    useLockBodyScroll()

    const animated = isOpen !== undefined

    if (typeof window === "undefined") return null

    const modalContent = (
        <div
            className={`fixed inset-0 z-100 flex items-center justify-center px-5 backdrop-blur-sm
                ${overModal ? 'bg-black/20' : 'bg-black/40'}
                ${animated ? `transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}` : ''}
            `}
            onClick={onClose}
        >
            <div
                className={`relative max-w-lg w-full bg-white rounded-lg shadow-2xl
                    ${animated ? `transition-all duration-300 ease-out origin-center ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2"}` : ''}
                `}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-center py-2 border-b border-[#262626]/25 rounded-t-xl">
                    <h3 className="text-base lg:text-lg font-semibold">
                        {title}
                    </h3>
                </div>

                <div className="p-5">
                    <p className="text-center text-xs lg:text-sm text-[#262626]/75">
                        {description}
                    </p>
                </div>

                <div className="px-5 pb-5 rounded-b-xl flex gap-3">
                    <button
                        onClick={onClose}
                        className={`${secondaryButton} w-1/2 justify-center`}
                    >
                        {cancelText}
                    </button>

                    <button
                        disabled={loading}
                        onClick={onConfirm}
                        className={`${primaryButton} w-1/2 justify-center`}
                    >
                        {loading ? "Cargando..." : confirmText}
                    </button>
                </div>

            </div>
        </div>
    )

    return createPortal(
        modalContent,
        document.body
    )
}