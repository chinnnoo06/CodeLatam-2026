"use client"

import { logout } from "@/actions/auth/logout.action";
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll";
import { CandidateProfile, CompanyProfile } from "@/schemas/profile/profile.schema";
import { resetAllStores } from "@/stores/resetStores";
import { modalOptionsButton } from "@/utils/styles/button";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@/lib/I18n/navigation";
import { toast } from "react-toastify";

type ProfileOptionsModalProps = {
    isOpen: boolean
    onClose: () => void
    profileUser: CandidateProfile['user'] | CompanyProfile['user'],
    isOwner: boolean
}

export const ProfileOptionsModal = ({ isOpen, onClose, profileUser, isOwner }: ProfileOptionsModalProps) => {
    useLockBodyScroll()

    const queryClient = useQueryClient()

    const copyProfileLink = async () => {
        try {
            const url = `${process.env.NEXT_PUBLIC_DOMAIN}/profile/${profileUser.publicId}`

            await navigator.clipboard.writeText(url)

            toast.success("Link copiado correctamente", { className: "toast-success" })
        } catch (error) {
            console.error("Error al copiar:", error)
        }
    }

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center px-5 backdrop-blur-sm transition-opacity duration-300 bg-black/40 
                       ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onClose}>

            <div className={`relative max-w-lg w-full bg-white rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-out origin-center
                            ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-col">
                    <button className={modalOptionsButton} onClick={copyProfileLink}>
                        Copiar Link del Perfil
                    </button>

                    <div className="border-t border-[#262626]/25" />

                    {isOwner ? (
                        <>
                            <Link href={'/privacity'} className={modalOptionsButton}>
                                Condiciones y Privacidad
                            </Link>

                            <div className="border-t border-[#262626]/25" />

                            <Link href={`/${profileUser.role}/notifications`} className={modalOptionsButton}>
                                Notificaciones
                            </Link>

                            <div className="border-t border-[#262626]/25" />

                            <button className={`${modalOptionsButton} text-red-600/75`} onClick={async () => {
                                resetAllStores()
                                queryClient.clear()
                                await logout()
                            }}>
                                Cerrar Sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <button className={modalOptionsButton}>
                                Reportar Usuario
                            </button>
                        </>
                    )}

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