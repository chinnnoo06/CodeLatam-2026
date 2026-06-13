"use client"

import { EditPublication } from "./EditPublication";
import { RouteModal } from "@/components/ui/RouteModal";
import { useRouter } from "@/lib/I18n/navigation";
import { Publication } from "@/schemas/publication/publication.schema";

type PublicationPageWrapperProps = {
    publication: Publication
    variant?: "modal" | "page"
}

export const PublicationEditPageWrapper = ({ publication, variant = "modal" }: PublicationPageWrapperProps) => {
    const router = useRouter()
    const isModal = variant === "modal"

    const handleCloseModal = () => {
        router.back()
    }

    const content = <EditPublication publication={publication} isModal={isModal}
        onCloseModal={variant === "modal" ? handleCloseModal : undefined} />

    if (variant === "modal") {
        return (
            <RouteModal title="Editar Publicación" onClose={handleCloseModal}>
                {content}
            </RouteModal>
        )
    }

    return (
        <div className="flex flex-col rounded-lg my-5 lg:my-10 px-4">
            <div className="flex flex-col gap-2 mb-6">
                <h2 className="text-[#262626] font-bold leading-tight text-3xl lg:text-4xl relative inline-block">
                    Editar Publicación
                </h2>

                <p className="text-sm lg:text-base text-[#262626]/75">
                    Realiza cambios en tu publicación y guarda la información actualizada.
                </p>
            </div>

            {content}
        </div>
    )

}