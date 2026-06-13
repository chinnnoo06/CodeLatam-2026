"use client"

import { ModalTrigger } from "@/components/ui/ModalTrigger"
import Image from "next/image"
import { UploadProfilePhotoModal } from "./UploadProfilePhotoModal"
import { primaryButton } from "@/utils/styles/button"
import { getProfilePhotoUrl } from "@/utils/media"
import { SessionCandidate, SessionCompany } from "@/schemas/auth/session.type"

export const UpdateProfilePhoto = ({ session }: { session: SessionCandidate | SessionCompany }) => {
    const photoUrl = getProfilePhotoUrl(
        session.profile.user.profilePhoto,
        session.role
    );

    return (
        <div className="flex flex-col small:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-3">
                <Image
                    width={100}
                    height={100}
                    src={photoUrl}
                    alt='Foto de Perfil'
                    className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover"
                    priority
                />
                <div className="flex flex-col">
                    <p className="text-xs sm:text-sm lg:text-base text-[#262626]/75">{session.profile.name}</p>
                    {session.role === "candidate" && (
                        <p className="text-xs sm:text-sm lg:text-base text-[#262626]/75">{session.profile.surname}</p>
                    )}
                </div>

            </div>

            <div className="flex items-center">
                <ModalTrigger
                    renderTrigger={(onOpen) => (
                        <button className={primaryButton} onClick={onOpen}>
                            Editar Foto
                        </button>
                    )}
                >
                    {(onClose, isOpen) => (
                        <UploadProfilePhotoModal isOpen={isOpen} onClose={onClose} actualPhoto={photoUrl} />
                    )}
                </ModalTrigger>
            </div>

        </div>
    )
}
