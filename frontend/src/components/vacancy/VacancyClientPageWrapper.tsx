"use client"

import { useRouter } from "@/lib/I18n/navigation"
import { Spinner } from "../ui/Spinner"
import { notFound } from "next/navigation"
import { RouteModal } from "../ui/RouteModal";
import { useEffect } from "react";
import { VacancyDetails } from "./VacancyDetails";
import { generateVacancySlug } from "@/utils/format";
import { useVacancyInteractionStore } from "@/stores/vacancyInteractionStore"
import { useGetVacancy } from "@/hooks/vacancy/useGetVacancy";
import { VacancyBreadcrumb } from "./VacancyBreadcrumb";
import { useIsDesktop } from "@/hooks/ui/useIsDesktop";

type VacancyClientPageWrapperProps = {
    titleFromUrl: string,
    publicId: string,
    variant?: "modal" | "page"
}

export const VacancyClientPageWrapper = ({ titleFromUrl, publicId, variant = "modal" }: VacancyClientPageWrapperProps) => {
    const isDesktop = useIsDesktop()

    const { data: vacancy, isLoading, error } = useGetVacancy({ publicId })

    const router = useRouter()
    const isModal = variant === "modal"

    const initializeVacancyInteraction = useVacancyInteractionStore(state => state.initializeVacancyInteraction)

    useEffect(() => {
        if (!vacancy) return

        const realSlug = generateVacancySlug(vacancy.title, vacancy.publicId)

        const currentSlug = `${titleFromUrl}--${publicId}`

        if (realSlug !== currentSlug) {
            router.replace(`/vacancy/${realSlug}`)
        }
    }, [vacancy, titleFromUrl, publicId, router])

    useEffect(() => {
        if (!vacancy) return

        initializeVacancyInteraction(
            vacancy.publicId,
            {
                isFavorite: vacancy.isFavorite ?? false,
                applicationStatus: vacancy.application?.status ?? null
            }
        )
    }, [vacancy])

    if (isLoading) {
        const loadingContent = (
            <>
                {isDesktop ? (
                    <div className={`flex items-center justify-center h-[80vh] w-full bg-white rounded-lg ${isModal ? 'shadow-lg' : 'border border-[#262626]/15'}`}>
                        <Spinner />
                    </div>
                ) : (
                    <div className='flex items-center justify-center h-[80vh]'>
                        <Spinner />
                    </div>
                )}

            </>
        )

        if (variant === "modal") {
            return (
                <RouteModal
                    title="Vacante"
                    onClose={() => router.back()}
                >
                    {loadingContent}
                </RouteModal>
            )
        }

        return (
            <>
                {isDesktop ? (
                    <div className="my-5 lg:my-10 px-4">
                        {loadingContent}
                    </div>
                ) : (
                    <>
                        {loadingContent}
                    </>
                )}
            </>
        )
    }

    if (error || !vacancy) {
        notFound()
    }

    const handleCloseModal = () => {
        router.back()
    }

    const content = <VacancyDetails vacancy={vacancy} isModal={isModal} isDesktop={isDesktop} onCloseModal={variant === "modal"
        ? handleCloseModal
        : undefined
    } />

    if (variant === "modal") {
        return (
            <RouteModal
                title="Vacante"
                onClose={handleCloseModal}
            >
                {content}
            </RouteModal>
        )
    }

    const BreadcrumbContent = <VacancyBreadcrumb vacancy={{
        isAuthor: vacancy.isAuthor,
        company: vacancy.company,
        tittle: vacancy.title
    }} />

    return (
        <div className='my-5 lg:my-10'>
            {isDesktop ? (
                <div className="px-4">
                    {BreadcrumbContent}

                    {content}
                </div>
            ) : (
                <>
                    <div className="px-4">
                        {BreadcrumbContent}
                    </div>
                    
                    <div className="border-y border-[#262626]/25 ">
                        {content}
                    </div>

                </>
            )}
        </div>
    )
}
