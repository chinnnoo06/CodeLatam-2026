import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { addComment } from '@/actions/publication/add-comment.action'
import { deleteComment } from "@/actions/publication/delete-comment.action";
import { useFormStatus } from "../../form/useFormStatus";
import { usePublicationInteractionStore } from "@/stores/publicationInteractionStore";
import { PublicationCommentForm } from "@/schemas/publication/comments/comment.form.schema";
import { PublicationReplyComment, ReplyTo } from "@/schemas/publication/comments/comment.schema";
import { Publication } from "@/schemas/publication/publication.schema";

type useCommentsParams = {
    publicationPublicId: Publication['publicId'],
    replyTo?: ReplyTo,
    clearReply?: () => void
}

export const useComments = ({ publicationPublicId, replyTo, clearReply }: useCommentsParams) => {
    const setCommentsCount = usePublicationInteractionStore(store => store.setCommentsCount)
    const commentsCount = usePublicationInteractionStore(store => store.publicationInteractions[publicationPublicId]?.commentsCount) ?? 0

    const { loading: loadingAdd, startLoading: startLoadingAdd, stopLoading: stopLoadingAdd } = useFormStatus()

    const [errorAdd, setErrorAdd] = useState<string | null>(null)

    const { loading: loadingDelete, startLoading: startLoadingDelete, stopLoading: stopLoadingDelete } = useFormStatus()
    const [errorDelete, setErrorDelete] = useState<string | null>(null)

    const queryClient = useQueryClient()

    const handleAddComment = async (data: PublicationCommentForm, scrollToTopRef: React.MutableRefObject<() => void>) => {
        startLoadingAdd()

        let finalParentId: number | undefined = undefined

        if (replyTo && replyTo !== null) {
            finalParentId = replyTo.replyToId && replyTo.parentId && replyTo.replyToId !== replyTo.parentId
                ? replyTo.replyToId
                : replyTo.parentId
        }

        const payload: PublicationCommentForm = {
            content: data.content,
            parentId: finalParentId
        }

        const res = await addComment(publicationPublicId, payload)

        stopLoadingAdd()

        if (res.error) {
            setErrorAdd(res.error)
            return
        }

        setErrorAdd(null)

        if (replyTo?.parentId) {
            await queryClient.invalidateQueries({
                queryKey: ['publicationParentComments', publicationPublicId]
            })
            await queryClient.invalidateQueries({
                queryKey: ['publicationAnswerComments', publicationPublicId, replyTo.parentId]
            })
        } else {
            await queryClient.invalidateQueries({
                queryKey: ['publicationParentComments', publicationPublicId]
            })
            scrollToTopRef.current()
        }

        setCommentsCount(publicationPublicId, commentsCount + 1)

        if(clearReply) clearReply
    }

    const handleDeleteComment = async (commentId: number, parentId?: PublicationReplyComment['parentId'], repliesCount?: number) => {
        startLoadingDelete()

        const res = await deleteComment(publicationPublicId, commentId)

        if (res.error) {
            setErrorDelete(res.error)
            stopLoadingDelete()
            return
        }

        setErrorDelete(null)

        if (parentId) {
            await queryClient.invalidateQueries({
                queryKey: ['publicationParentComments', publicationPublicId]
            })
            await queryClient.invalidateQueries({
                queryKey: ['publicationReplyComments', publicationPublicId, parentId]
            })
            setCommentsCount(publicationPublicId, commentsCount - 1)
        } else {
            await queryClient.invalidateQueries({
                queryKey: ['publicationParentComments', publicationPublicId]
            })
            const totalToRemove = 1 + (repliesCount ?? 0)
            setCommentsCount(publicationPublicId, commentsCount - totalToRemove)
        }

        stopLoadingDelete()
    }

    return {
        commentsCount,
        replyTo,
        addComment: {
            handleAddComment,
            loading: loadingAdd,
            error: errorAdd
        },
        deleteComment: {
            handleDeleteComment,
            loading: loadingDelete,
            error: errorDelete
        }
    }
}
