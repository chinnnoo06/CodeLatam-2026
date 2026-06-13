import { useState } from "react"
import { toggleCommentReaction } from "@/actions/publication/toggle-comment-reaction.action"
import { useFormStatus } from "../../form/useFormStatus"
import { useCommentInteractionStore } from "@/stores/commentInteractionStore"

type useCommentReactionParams = {
    publicationPublicId: string,
    commentId: number
}

export const useCommentReaction = ({ publicationPublicId, commentId }: useCommentReactionParams) => {
    const { getIsLiked, setIsLiked, getReactionsCount, setReactionsCount } = useCommentInteractionStore()
    const [error, setError] = useState<string | null>(null)
    const { loading, startLoading, stopLoading } = useFormStatus()

    const isLiked = getIsLiked(commentId)
    const reactionsCount = getReactionsCount(commentId)

    const handleClick = async () => {
        startLoading()

        const nextState = !isLiked

        setIsLiked(commentId, nextState)
        setReactionsCount(commentId, nextState ? reactionsCount + 1 : reactionsCount - 1)

        const res = await toggleCommentReaction(
            publicationPublicId,
            commentId,
            nextState
        )

        if (res.error) {
            setError(res.error)
            setIsLiked(commentId, !nextState)
            setReactionsCount(commentId, reactionsCount)
        }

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
