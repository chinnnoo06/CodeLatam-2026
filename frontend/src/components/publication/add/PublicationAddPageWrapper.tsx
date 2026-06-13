"use client"

import { RouteModal } from "@/components/ui/RouteModal";
import { HandleAddPublication } from "./HandleAddPublication";
import { useRouter } from "@/lib/I18n/navigation";
import { useAuthStore } from "@/stores/authStore";

type PublicationAddPageWrapperProps = {
    variant?: "modal" | "page"
}

export const PublicationAddPageWrapper = ({ variant = "modal" }: PublicationAddPageWrapperProps) => {
    const candidate = useAuthStore(store => store.candidate)
    const company = useAuthStore(store => store.company)

    const router = useRouter()
    const isModal = variant === "modal"

    let currentUserPublicId: string | null

    if (candidate) currentUserPublicId = candidate.user.publicId

    if (company) currentUserPublicId = company.user.publicId

    const handleCloseModal = () => {
        router.back()
    }

    const content = <HandleAddPublication publicId={currentUserPublicId!} isModal={isModal} onCloseModal={variant === "modal" ? handleCloseModal : undefined} />

    if (variant === "modal") {
        return (
            <RouteModal title="Crear Publicación" onClose={handleCloseModal}>
                {content}
            </RouteModal>
        )
    }

    return (
        <div className="flex flex-col rounded-lg my-5 lg:my-10 px-4">
            <div className="flex flex-col gap-2 mb-6">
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