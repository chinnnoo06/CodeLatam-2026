import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { addComment } from "@/actions/publication/add-comment.action";
import { deleteComment } from "@/actions/publication/delete-comment.action";
import { useFormStatus } from "../../form/useFormStatus";
import { useCommentCounts } from "./useCommentCounts";
import { useCommentReplyStore } from "@/stores/commentReplyStore";
import { PublicationCommentForm } from "@/schemas/publication/comments/comment.form.schema";
import { PublicationParentComment, PublicationReplyComment, ReplyTo } from "@/schemas/publication/comments/comment.schema";
import { Publication } from "@/schemas/publication/publication.schema";

type useCommentsParams = {
    publicationPublicId: Publication['publicId']
}

export const useComments = ({ publicationPublicId }: useCommentsParams) => {
    const queryClient = useQueryClient()

    const { commentsCount, registerAddedComment, registerDeletedComment } = useCommentCounts({ publicationPublicId })

    const replyTo = useCommentReplyStore(store => store.replies[publicationPublicId]) ?? null
    const setReplyToStore = useCommentReplyStore(store => store.setReplyTo)
    const clearReplyStore = useCommentReplyStore(store => store.clearReply)

    const setReplyTo = (value: ReplyTo) => setReplyToStore(publicationPublicId, value)
    const clearReply = () => clearReplyStore(publicationPublicId)

    const addStatus = useFormStatus()
    const deleteStatus = useFormStatus()

    const [errorAdd, setErrorAdd] = useState<string | null>(null)
    const [errorDelete, setErrorDelete] = useState<string | null>(null)

    const resolveParentId = (): number | undefined => {
        if (!replyTo) return undefined

        return replyTo.replyToId && replyTo.parentId && replyTo.replyToId !== replyTo.parentId
            ? replyTo.replyToId
            : replyTo.parentId
    }

    const handleAddComment = async (data: PublicationCommentForm, scrollToTopRef: React.MutableRefObject<() => void>) => {
        if (addStatus.loading) return

        setErrorAdd(null)

        addStatus.startLoading()

        const payload: PublicationCommentForm = {
            content: data.content,
            parentId: resolveParentId()
        }

        const res = await addComment(publicationPublicId, payload)

        addStatus.stopLoading()

        if (res.error) return setErrorAdd(res.error)

        if (replyTo?.parentId) {
            await queryClient.invalidateQueries({
                queryKey: ['publicationReplyComments', publicationPublicId, replyTo.parentId]
            })
        } else {
            await queryClient.invalidateQueries({
                queryKey: ['publicationParentComments', publicationPublicId]
            })
            scrollToTopRef.current()
        }

        registerAddedComment(replyTo?.parentId)

        clearReply()
    }

    const handleDeleteComment = async (
        commentId: PublicationParentComment['id'] | PublicationReplyComment['id'],
        parentId?: PublicationReplyComment['parentId'],
        repliesCount?: PublicationParentComment['repliesCount']
    ) => {
        if (deleteStatus.loading) return

        setErrorDelete(null)

        deleteStatus.startLoading()

        const res = await deleteComment(publicationPublicId, commentId)

        if (res.error) {
            deleteStatus.stopLoading()
            return setErrorDelete(res.error)
        }

        if (parentId) {
            await queryClient.invalidateQueries({
                queryKey: ['publicationReplyComments', publicationPublicId, parentId]
            })
        } else {
            await queryClient.invalidateQueries({
                queryKey: ['publicationParentComments', publicationPublicId]
            })
        }

        registerDeletedComment(parentId, repliesCount)

        deleteStatus.stopLoading()
    }

    return {
        commentsCount,

        replyTo,
        setReplyTo,
        clearReply,

        addComment: {
            handleAddComment,
            loading: addStatus.loading,
            error: errorAdd
        },

        deleteComment: {
            handleDeleteComment,
            loading: deleteStatus.loading,
            error: errorDelete
        }
    }
}
