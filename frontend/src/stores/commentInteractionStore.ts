import { create } from 'zustand'

type CommentInteractionState = {
    isLiked: boolean
    reactionsCount: number
    repliesCount: number
}

type CommentInteractionInit = {
    isLiked: boolean
    reactionsCount: number
    repliesCount?: number
}

type CommentInteractionStore = {
    commentInteractions: Record<number, CommentInteractionState>

    initializeCommentInteraction: (commentId: number, data: CommentInteractionInit) => void

    setIsLiked: (commentId: number, value: boolean) => void

    setReactionsCount: (commentId: number, value: number) => void

    setRepliesCount: (commentId: number, by: number) => void

    clearCommentInteractions: () => void
}

export const useCommentInteractionStore = create<CommentInteractionStore>()((set, get) => ({
    commentInteractions: {},

    initializeCommentInteraction: (commentId, data) =>
        set((state) => {

            // YA EXISTE -> NO SOBREESCRIBIR
            if (state.commentInteractions[commentId]) {
                return state
            }

            return {
                commentInteractions: {
                    ...state.commentInteractions,
                    [commentId]: {
                        isLiked: data.isLiked ?? false,
                        reactionsCount: data.reactionsCount ?? 0,
                        repliesCount: data.repliesCount ?? 0,
                    },
                },
            }
        }),

    setIsLiked: (commentId, value) =>
        set((state) => ({
            commentInteractions: {
                ...state.commentInteractions,
                [commentId]: {
                    ...state.commentInteractions[commentId],
                    isLiked: value,
                } as CommentInteractionState,
            },
        })),

    setReactionsCount: (commentId, value) =>
        set((state) => ({
            commentInteractions: {
                ...state.commentInteractions,
                [commentId]: {
                    ...state.commentInteractions[commentId],
                    reactionsCount: value,
                } as CommentInteractionState,
            },
        })),

    setRepliesCount: (commentId, value) =>
        set((state) => ({
            commentInteractions: {
                ...state.commentInteractions,
                [commentId]: {
                    ...state.commentInteractions[commentId],
                    repliesCount: value,
                } as CommentInteractionState,
            },
        })),

    clearCommentInteractions: () =>
        set({
            commentInteractions: {},
        }),

}))