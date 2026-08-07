import { create } from 'zustand'
import { DraftVacancy } from '../schemas/vacancy/vacancy.form.schema'

type Errors = Partial<Record<keyof DraftVacancy, string>>

export type AddVacancyFormStore = {
    stepFormVacancy: number
    draftVacancy: Partial<DraftVacancy>
    errorsVacancy: Errors

    setFieldVacancy: <K extends keyof DraftVacancy>(name: K, value: DraftVacancy[K]) => void
    setErrorsVacancy: (errorsVacancy: Errors) => void
    clearErrorsVacancy: () => void

    nextStepVacancy: () => void
    previousStepVacancy: () => void
    clearRegisterVacancy: () => void
}

export const useAddVacancyFormStore = create<AddVacancyFormStore>()((set, get) => ({
    stepFormVacancy: 1,

    draftVacancy: {},

    errorsVacancy: {},

    setFieldVacancy: (name, value) =>
        set(state => ({
            draftVacancy: {
                ...state.draftVacancy,
                [name]: value
            }
        })),

    setErrorsVacancy: (errorsVacancy) => set({ errorsVacancy }),

    clearErrorsVacancy: () => set({ errorsVacancy: {} }),

    nextStepVacancy: () => {
        set(state => {
            if (state.stepFormVacancy === 2) return state
            return { stepFormVacancy: state.stepFormVacancy + 1 }
        })
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
    },

    previousStepVacancy: () => {
        set(state => {
            if (state.stepFormVacancy === 1) return state
            return { stepFormVacancy: state.stepFormVacancy - 1 }
        })
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
    },

    clearRegisterVacancy: () => set({
        stepFormVacancy: 1,
        draftVacancy: {},
        errorsVacancy: {}
    })
}))