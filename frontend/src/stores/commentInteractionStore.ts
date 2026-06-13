import { create } from 'zustand'

type CommentInteractionState = {
    isLiked: boolean
    reactionsCount: number
}

type CommentInteractionStore = {
    commentInteractions: Record<number, CommentInteractionState>

    initializeCommentInteraction: (
        commentId: number,
        data: CommentInteractionState
    ) => void

    setIsLiked: (commentId: number, value: boolean) => void
    getIsLiked: (commentId: number) => boolean

    setReactionsCount: (commentId: number, value: number) => void
    getReactionsCount: (commentId: number) => number

    clearCommentInteractions: () => void
}

export const useCommentInteractionStore =
    create<CommentInteractionStore>()((set, get) => ({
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
                            reactionsCount: data.reactionsCount ?? 0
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
                    },
                },
            })),

        getIsLiked: (commentId) => {
            return (
                get().commentInteractions[commentId]?.isLiked ?? false
            )
        },

        setReactionsCount: (commentId, value) =>
            set((state) => ({
                commentInteractions: {
                    ...state.commentInteractions,
                    [commentId]: {
                        ...state.commentInteractions[commentId],
                        reactionsCount: value,
                    },
                },
            })),

        getReactionsCount: (commentId) => {
            return (
                get().commentInteractions[commentId]?.reactionsCount ?? 0
            )
        },

        clearCommentInteractions: () =>
            set({
                commentInteractions: {},
            }),

    }))