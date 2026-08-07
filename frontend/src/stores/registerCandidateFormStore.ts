import { DraftCandidate } from '@/schemas/auth/candidate-register.schema'
import { create } from 'zustand'

type Errors = Partial<Record<keyof DraftCandidate, string>>

export type RegisterCandidateFormStore = {
    stepFormCandidate: number
    draftCandidate: Partial<DraftCandidate>
    errorsCandidate: Errors

    setFieldCandidate: <K extends keyof DraftCandidate>(name: K, value: DraftCandidate[K] | undefined) => void
    setErrorsCandidate: (errorsCandidate: Errors) => void
    clearErrorsCandidate: () => void

    nextStepCandidate: () => void
    previousStepCandidate: () => void
    clearRegisterCandidate: () => void
}

export const useRegisterCandidateFormStore = create<RegisterCandidateFormStore>()((set, get) => ({

    stepFormCandidate: 1,

    draftCandidate: {},

    errorsCandidate: {},

    setFieldCandidate: (name, value) =>
        set(state => ({
            draftCandidate: {
                ...state.draftCandidate,
                [name]: value
            }
        })),

    setErrorsCandidate: (errorsCandidate) => set({ errorsCandidate }),

    clearErrorsCandidate: () => set({ errorsCandidate: {} }),

    nextStepCandidate: () => {
        set(state => {
            if (state.stepFormCandidate === 3) return state
            return { stepFormCandidate: state.stepFormCandidate + 1 }
        })
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
    },

    previousStepCandidate: () => {
        set(state => {
            if (state.stepFormCandidate === 1) return state
            return { stepFormCandidate: state.stepFormCandidate - 1 }
        })
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
    },

    clearRegisterCandidate: () => set({
        stepFormCandidate: 1,
        draftCandidate: {},
        errorsCandidate: {}
    })
}))