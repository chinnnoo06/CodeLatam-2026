import { DraftCompany } from '@/schemas/auth/company-register.schema'
import { create } from 'zustand'

type Errors = Partial<Record<keyof DraftCompany, string>>

type RegisterCompanyFormStore = {
    stepFormCompany: number
    draftCompany: Partial<DraftCompany>
    errorsCompany: Errors

    setFieldCompany: <K extends keyof DraftCompany>(name: K,  value: DraftCompany[K] | undefined) => void
    setErrorsCompany: (errorsCompany: Errors) => void
    clearErrorsCompany: () => void

    nextStepCompany: () => void
    previousStepCompany: () => void
    clearRegisterCompany: () => void
}

export const useRegisterCompanyFormStore =
    create<RegisterCompanyFormStore>((set, get) => ({

        stepFormCompany: 1,

        draftCompany: {},

        errorsCompany: {},

        setFieldCompany: (name, value) =>
            set(state => ({
                draftCompany: {
                    ...state.draftCompany,
                    [name]: value
                }
            })),

        setErrorsCompany: (errorsCompany) => set({ errorsCompany }),

        clearErrorsCompany: () => set({ errorsCompany: {} }),

        nextStepCompany: () => {
            set(state => {
                if (state.stepFormCompany === 2) return state
                return { stepFormCompany: state.stepFormCompany + 1 }
            })
            setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
        },

        previousStepCompany: () => {
            set(state => {
                if (state.stepFormCompany === 1) return state
                return { stepFormCompany: state.stepFormCompany - 1 }
            })
            setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
        },

        clearRegisterCompany: () => set({
            stepFormCompany: 1,
            draftCompany: {},
            errorsCompany: {}
        })

    }))