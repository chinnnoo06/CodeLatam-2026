import { create } from 'zustand'
import { ReplyTo } from '@/schemas/publication/comments/comment.schema'

type CommentReplyStore = {
    replies: Record<string, ReplyTo>

    getReplyTo: (publicationPublicId: string) => ReplyTo
    setReplyTo: (publicationPublicId: string, replyTo: ReplyTo) => void
    clearReply: (publicationPublicId: string) => void

    clearCommentReplies: () => void
}

export const useCommentReplyStore =
    create<CommentReplyStore>()((set, get) => ({
        replies: {},

        getReplyTo: (publicationPublicId) =>
            get().replies[publicationPublicId] ?? null,

        setReplyTo: (publicationPublicId, replyTo) =>
            set((state) => ({
                replies: {
                    ...state.replies,
                    [publicationPublicId]: replyTo,
                },
            })),

        clearReply: (publicationPublicId) =>
            set((state) => ({
                replies: {
                    ...state.replies,
                    [publicationPublicId]: null,
                },
            })),

        clearCommentReplies: () =>
            set({
                replies: {},
            }),
    }))
