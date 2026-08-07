"use client"

import { RouteModal } from "@/components/ui/RouteModal";
import { useRouter } from "@/lib/I18n/navigation";
import { HandleAddVacancyForm } from "./HandleAddVacancyForm";
import { useAuthStore } from "@/stores/authStore";
import { CatalogVacancyFormResponse } from "@/schemas/catalog/catalog.response.schema";

type VacancyAddPageWrapperProps = {
    variant?: "modal" | "page"
    catalogForm: CatalogVacancyFormResponse
}

export const VacancyAddPageWrapper = ({ catalogForm, variant = "modal" }: VacancyAddPageWrapperProps) => {
    const user = useAuthStore(store => store.user)

    const router = useRouter()
    const isModal = variant === "modal"

    if (!user) return

    const currentUserPublicId = user.publicId

    const handleCloseModal = () => {
        router.back()
    }

    const content = <HandleAddVacancyForm publicId={currentUserPublicId!} isModal={isModal}
        onCloseModal={variant === "modal" ? handleCloseModal : undefined} catalogForm={catalogForm} />

    if (variant === "modal") {
        return (
            <RouteModal title="Crear Vacante" onClose={handleCloseModal}>
                {content}
            </RouteModal>
        )
    }

    return (
        <div className="flex flex-col rounded-lg my-5 px-5">
            <div className="flex flex-col gap-2 mb-5">
                <h2 className="text-[#262626] font-bold leading-tight text-3xl lg:text-4xl relative inline-block">
                    Crear Vacante
                </h2>

                <p className="text-sm lg:text-base text-[#262626]/75">
                    Crea una vacante, define los requisitos y recibe postulaciones de candidatos.
                </p>
            </div>

            {content}
        </div>
    )
}