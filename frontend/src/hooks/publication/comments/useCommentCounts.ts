import { usePublicationInteractionStore } from "@/stores/publicationInteractionStore";
import { useCommentInteractionStore } from "@/stores/commentInteractionStore";
import { Publication } from "@/schemas/publication/publication.schema";
import { PublicationParentComment, PublicationReplyComment } from "@/schemas/publication/comments/comment.schema";

type useCommentCountsParams = {
    publicationPublicId: Publication['publicId']
}

export const useCommentCounts = ({ publicationPublicId }: useCommentCountsParams) => {
    const setCommentsCount = usePublicationInteractionStore(store => store.setCommentsCount)
    const commentsCount = usePublicationInteractionStore(store => store.publicationInteractions[publicationPublicId]?.commentsCount) ?? 0

    const setRepliesCount = useCommentInteractionStore(store => store.setRepliesCount)

    const getRepliesCount = (commentId: number) =>
        useCommentInteractionStore.getState().commentInteractions[commentId]?.repliesCount ?? 0

    const registerAddedComment = (parentId?: PublicationReplyComment['parentId']) => {
        if (parentId) {
            setRepliesCount(parentId, getRepliesCount(parentId) + 1)
        }

        setCommentsCount(publicationPublicId, commentsCount + 1)
    }

    const registerDeletedComment = (parentId?: PublicationReplyComment['parentId'], repliesCount?: PublicationParentComment['repliesCount']) => {
        if (parentId) {
            setRepliesCount(parentId, Math.max(0, getRepliesCount(parentId) - 1))
            setCommentsCount(publicationPublicId, commentsCount - 1)
        } else {
            const totalToRemove = 1 + (repliesCount ?? 0)
            setCommentsCount(publicationPublicId, commentsCount - totalToRemove)
        }
    }

    return {
        commentsCount,
        registerAddedComment,
        registerDeletedComment
    }
}