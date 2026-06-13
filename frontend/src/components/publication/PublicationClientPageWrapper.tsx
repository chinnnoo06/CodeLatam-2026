"use client"

import { RouteModal } from "../ui/RouteModal";
import { PublicationDetails } from "./PublicationDetails";
import { PublicationCard } from "./PublicationCard";
import { useRouter } from "@/lib/I18n/navigation";
import { usePublicationInteractionStore } from "@/stores/publicationInteractionStore";
import { useEffect } from "react";
import { Spinner } from "../ui/Spinner";
import { notFound } from "next/navigation";
import { useGetPublication } from "@/hooks/publication/useGetPublication";
import { PublicationBreadcrumb } from "./PublicationBreadcrumb";
import { useIsDesktop } from "@/hooks/ui/useIsDesktop";

type PublicationPageWrapperProps = {
    publicId: string,
    variant?: "modal" | "page"
}

export const PublicationClientPageWrapper = ({ publicId, variant = "modal" }: PublicationPageWrapperProps) => {
    const isDesktop = useIsDesktop()

    const { data: publication, isLoading, error } = useGetPublication({ publicId })

    const router = useRouter()
    const isModal = variant === "modal"

    const initializePublicationInteraction = usePublicationInteractionStore(state => state.initializePublicationInteraction)

    useEffect(() => {
        if (!publication) return

        initializePublicationInteraction(
            publication.publicId,
            {
                isLiked: publication.isLiked,
                reactionsCount: publication.reactionsCount ?? 0,
                isFavorite: publication.isFavorite,
                commentsCount: publication.commentsCount ?? 0,
            }
        )
    }, [publication])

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
                    title="Publicación"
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

    if (error || !publication) {
        notFound()
    }

    const handleCloseModal = () => {
        router.back()
    }

    const content = isDesktop ? (
        <PublicationDetails
            publication={publication}
            isModal={isModal}
            onCloseModal={
                variant === "modal"
                    ? handleCloseModal
                    : undefined
            }
        />
    ) : (
        <PublicationCard
            publication={publication}
            isModal={isModal}
            onCloseModal={
                variant === "modal"
                    ? handleCloseModal
                    : undefined
            }
        />
    )

    if (variant === "modal") {
        return (
            <RouteModal
                title="Publicación"
                onClose={handleCloseModal}
            >
                {content}
            </RouteModal>
        )
    }

    const PublicationBreadcrumbContent = <PublicationBreadcrumb publication={{
        isAuthor: publication.isAuthor,
        user: publication.user,
    }} />

    return (
        <div className='my-5 lg:my-10'>
            {isDesktop ? (
                <div className="px-4">
                    {PublicationBreadcrumbContent}

                    <div className="">
                    </div>
                    {content}
                </div>
            ) : (
                <>
                    <div className="px-4">
                        {PublicationBreadcrumbContent}
                    </div>

                    <div className="border-t border-[#262626]/25">
                        {content}
                    </div>

                </>
            )}
        </div>
    )
}