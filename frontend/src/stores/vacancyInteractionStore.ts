import { ApplicationStatus } from '@/schemas/enums.schema'
import { create } from 'zustand'

type VacancyInteractionState = {
    isFavorite: boolean
    applicationStatus: ApplicationStatus | null
}

type VacancyInteractionStore = {
    VacancyInteractions: Record<string, VacancyInteractionState>

    initializeVacancyInteraction: (
        publicId: string,
        data: VacancyInteractionState
    ) => void

    setIsFavorite: (publicId: string, value: boolean) => void

    applyToVacancy: (publicId: string) => void
    rollbackApplyToVacancy: (publicId: string) => void

    clearVacancyInteractions: () => void
}

export const useVacancyInteractionStore =
    create<VacancyInteractionStore>()((set, get) => ({
        VacancyInteractions: {},

        initializeVacancyInteraction: (publicId, data) =>
            set((state) => {
                if (state.VacancyInteractions[publicId]) {
                    return state
                }

                return {
                    VacancyInteractions: {
                        ...state.VacancyInteractions,
                        [publicId]: {
                            isFavorite: data.isFavorite ?? false,
                            applicationStatus: data.applicationStatus ?? null,
                        },
                    },
                }
            }),

        setIsFavorite: (publicId, value) =>
            set((state) => ({
                VacancyInteractions: {
                    ...state.VacancyInteractions,
                    [publicId]: {
                        ...state.VacancyInteractions[publicId],
                        isFavorite: value,
                    } as VacancyInteractionState,
                },
            })),

        applyToVacancy: (publicId) =>
            set((state) => ({
                VacancyInteractions: {
                    ...state.VacancyInteractions,
                    [publicId]: {
                        ...state.VacancyInteractions[publicId],
                        applicationStatus: "applied",
                    } as VacancyInteractionState,
                },
            })),

        rollbackApplyToVacancy: (publicId) =>
            set((state) => ({
                VacancyInteractions: {
                    ...state.VacancyInteractions,
                    [publicId]: {
                        ...state.VacancyInteractions[publicId],
                        applicationStatus: null,
                    } as VacancyInteractionState,
                },
            })),

        clearVacancyInteractions: () =>
            set({
                VacancyInteractions: {},
            }),
    }))