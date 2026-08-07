import { create } from 'zustand'

type PublicationInteractionState = {
    isLiked: boolean
    reactionsCount: number
    isFavorite: boolean
    commentsCount: number
}

type PublicationInteractionStore = {
    publicationInteractions: Record<string, PublicationInteractionState>

    initializePublicationInteraction: (
        publicId: string,
        data: PublicationInteractionState
    ) => void

    setIsLiked: (publicId: string, value: boolean) => void

    setReactionsCount: (publicId: string, value: number) => void

    setIsFavorite: (publicId: string, value: boolean) => void

    setCommentsCount: (publicId: string, value: number) => void

    clearPublicationInteractions: () => void
}

export const usePublicationInteractionStore =
    create<PublicationInteractionStore>()((set, get) => ({
        publicationInteractions: {},

        initializePublicationInteraction: (publicId, data) =>
            set((state) => {

                // YA EXISTE -> NO SOBREESCRIBIR
                if (state.publicationInteractions[publicId]) {
                    return state
                }

                return {
                    publicationInteractions: {
                        ...state.publicationInteractions,
                        [publicId]: {
                            isLiked: data.isLiked ?? false,
                            reactionsCount: data.reactionsCount ?? 0,
                            isFavorite: data.isFavorite ?? false,
                            commentsCount: data.commentsCount ?? 0,
                        },
                    },
                }
            }),

        setIsLiked: (publicId, value) =>
            set((state) => ({
                publicationInteractions: {
                    ...state.publicationInteractions,
                    [publicId]: {
                        ...state.publicationInteractions[publicId],
                        isLiked: value,
                    } as PublicationInteractionState,
                },
            })),

        setReactionsCount: (publicId, value) =>
            set((state) => ({
                publicationInteractions: {
                    ...state.publicationInteractions,
                    [publicId]: {
                        ...state.publicationInteractions[publicId],
                        reactionsCount: value,
                    } as PublicationInteractionState,
                },
            })),

        setIsFavorite: (publicId, value) =>
            set((state) => ({
                publicationInteractions: {
                    ...state.publicationInteractions,
                    [publicId]: {
                        ...state.publicationInteractions[publicId],
                        isFavorite: value,
                    } as PublicationInteractionState,
                }
            })),

        setCommentsCount: (publicId, value) =>
            set((state) => ({
                publicationInteractions: {
                    ...state.publicationInteractions,
                    [publicId]: {
                        ...state.publicationInteractions[publicId],
                        commentsCount: value,
                    } as PublicationInteractionState,
                },
            })),

        clearPublicationInteractions: () =>
            set({
                publicationInteractions: {},
            }),

    }))