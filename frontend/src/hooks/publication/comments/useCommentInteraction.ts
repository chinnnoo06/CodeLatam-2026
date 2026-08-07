import { useEffect, useState } from "react";
import { toggleCommentReaction } from "@/actions/publication/toggle-comment-reaction.action";
import { useFormStatus } from "../../form/useFormStatus";
import { useCommentInteractionStore } from "@/stores/commentInteractionStore";
import { PublicationParentComment, PublicationReplyComment } from "@/schemas/publication/comments/comment.schema";
import { Publication } from "@/schemas/publication/publication.schema";

type useCommentInteractionParams = {
    publicationPublicId: Publication['publicId'],
    commentId: PublicationParentComment['id'] | PublicationReplyComment['id'],
}

export const useCommentInteraction = ({ publicationPublicId, commentId }: useCommentInteractionParams) => {
    const setIsLiked = useCommentInteractionStore(store => store.setIsLiked)
    const setReactionsCount = useCommentInteractionStore(store => store.setReactionsCount)

    const isLiked = useCommentInteractionStore(store => store.commentInteractions[commentId]?.isLiked ?? false)
    const reactionsCount = useCommentInteractionStore(store => store.commentInteractions[commentId]?.reactionsCount ?? 0)
    const repliesCount = useCommentInteractionStore(store => store.commentInteractions[commentId]?.repliesCount ?? 0)

    const { loading, startLoading, stopLoading } = useFormStatus()
    const [error, setError] = useState<string | null>(null)

    const handleClick = async () => {
        if (loading) return

        startLoading()

        const nextState = !isLiked

        setIsLiked(commentId, nextState)
        setReactionsCount(commentId, nextState ? reactionsCount + 1 : reactionsCount - 1)

        const res = await toggleCommentReaction(publicationPublicId, commentId, nextState)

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
        repliesCount,
        loading,
        error,
        handleClick
    }
}
