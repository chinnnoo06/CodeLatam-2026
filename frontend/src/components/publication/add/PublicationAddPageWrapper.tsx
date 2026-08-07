"use client"

import { RouteModal } from "@/components/ui/RouteModal";
import { HandleAddPublication } from "./HandleAddPublication";
import { useRouter } from "@/lib/I18n/navigation";
import { useAuthStore } from "@/stores/authStore";

type PublicationAddPageWrapperProps = {
    variant?: "modal" | "page"
}

export const PublicationAddPageWrapper = ({ variant = "modal" }: PublicationAddPageWrapperProps) => {
    const user = useAuthStore(store => store.user)

    const router = useRouter()
    const isModal = variant === "modal"

    if(!user) return

    const currentUserPublicId = user.publicId

    const handleCloseModal = () => {
        router.back()
    }

    const content = <HandleAddPublication publicId={currentUserPublicId} isModal={isModal} onCloseModal={variant === "modal" ? handleCloseModal : undefined} />

    if (variant === "modal") {
        return (
            <RouteModal title="Crear Publicación" onClose={handleCloseModal}>
                {content}
            </RouteModal>
        )
    }

    return (
        <div className="flex flex-col rounded-lg my-5 px-5">
            <div className="flex flex-col gap-2 mb-5">
                <h2 className="text-[#262626] font-bold leading-tight text-3xl lg:text-4xl relative inline-block">
                    Crear Publicación
                </h2>

                <p className="text-sm lg:text-base text-[#262626]/75">
                    Crea una nueva publicación y compártela con tu red.
                </p>
            </div>

            {content}
        </div>
    )
}