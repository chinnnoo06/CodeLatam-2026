import { useState } from "react"
import { togglePublicationReaction } from "@/actions/publication/toggle-publication-reaction.action"
import { useQueryClient } from "@tanstack/react-query"
import { useFormStatus } from "../form/useFormStatus"
import { usePublicationInteractionStore } from "@/stores/publicationInteractionStore"
import { Publication } from "@/schemas/publication/publication.schema";

type usePublicationReactionParams = {
    publicId: Publication['publicId']
}

export const usePublicationReaction = ({ publicId }: usePublicationReactionParams) => {
    const setIsLiked = usePublicationInteractionStore(store => store.setIsLiked)
    const setReactionsCount = usePublicationInteractionStore(store => store.setReactionsCount)
    const isLiked = usePublicationInteractionStore(store => store.publicationInteractions[publicId]?.isLiked) ?? false
    const reactionsCount = usePublicationInteractionStore(store => store.publicationInteractions[publicId]?.reactionsCount) ?? 0

    const [error, setError] = useState<string | null>(null)
    const { loading, startLoading, stopLoading } = useFormStatus()

    const queryClient = useQueryClient()

    const handleClick = async () => {
        if (loading) return 
        setError(null)
        startLoading()

        const nextState = !isLiked

        setIsLiked(publicId, nextState)
        setReactionsCount(publicId, nextState ? reactionsCount + 1 : reactionsCount - 1)

        const res = await togglePublicationReaction(
            publicId,
            nextState
        )

        if (res.error) {
            setIsLiked(publicId, !nextState)
            setReactionsCount(publicId, reactionsCount)
            setError(res.error)
        }

        queryClient.resetQueries({
            queryKey: ['publicationReactions', publicId]
        })

        stopLoading()
    }

    return {
        isLiked,
        reactionsCount,
        loading,
        handleClick,
        error
    }
}
