import { useState } from "react"
import { toggleFavoritePublication } from "@/actions/publication/toggle-favorite-publication.action"
import { InfiniteData, useQueryClient } from "@tanstack/react-query"
import { useFormStatus } from "../form/useFormStatus"
import { usePublicationInteractionStore } from "@/stores/publicationInteractionStore"
import { PublicationInList } from "@/schemas/publication/publication.schema"
import { PublicationsResponse } from "@/schemas/publication/publication.response.schema"

export const useFavoritePublication = ({ publicId }: { publicId: string }) => {
    const setIsFavorite = usePublicationInteractionStore(store => store.setIsFavorite)
    const isFavorite = usePublicationInteractionStore(store => store.publicationInteractions[publicId]?.isFavorite) ?? false
    const [error, setError] = useState<string | null>(null)
    const { loading, startLoading, stopLoading } = useFormStatus()

    const queryClient = useQueryClient()

    const updateCache = (updater: (publications: PublicationInList[]) => PublicationInList[]) => {
        queryClient.setQueryData<InfiniteData<PublicationsResponse>>(
            ["favoritePublications"],
            oldData => {
                if (!oldData) return oldData

                return {
                    ...oldData,
                    pages: oldData.pages.map(page => ({
                        ...page,
                        publications: updater(page.publications)
                    }))
                }
            }
        )
    }
    const handleClick = async () => {
        if (loading) return
        
        setError(null)

        startLoading()

        const nextState = !isFavorite

        setIsFavorite(publicId, nextState)

        if (!nextState) {
            updateCache(publications => publications.filter(publication => publication.publicId !== publicId))
        }

        const res = await toggleFavoritePublication(
            publicId,
            nextState
        )

        if (res.error) {
            setIsFavorite(publicId, !nextState)

            if (!nextState) {
                await queryClient.resetQueries({
                    queryKey: ['favoritePublications']
                })
            }

            setError(res.error)
            stopLoading()
            return
        }

        if (nextState) {
            await queryClient.resetQueries({
                queryKey: ['favoritePublications']
            })
        }

        stopLoading()
    }

    return {
        isFavorite,
        loading,
        handleClick,
        error
    }
}
