import { Step1VacancyFormchema, Step2VacancyFormchema } from "@/schemas/vacancy/vacancy.form.schema";
import { useAddVacancyFormStore } from "@/stores/addVacancyFormStore";
import { useState } from "react";

export const useAddVacancyForm = () => {
    const stepFormVacancy = useAddVacancyFormStore(store => store.stepFormVacancy)
    const nextStepVacancy = useAddVacancyFormStore(store => store.nextStepVacancy)
    const previousStepVacancy = useAddVacancyFormStore(store => store.previousStepVacancy)
    const draftVacancy = useAddVacancyFormStore(store => store.draftVacancy)
    const setErrorsVacancy = useAddVacancyFormStore(store => store.setErrorsVacancy)
    const clearErrorsVacancy = useAddVacancyFormStore(store => store.clearErrorsVacancy)
    const clearRegisterVacancy = useAddVacancyFormStore(store => store.clearRegisterVacancy)

    const [showConfirmModal, setShowConfirmModal] = useState(false)

    const handleNext = async () => {

        if (stepFormVacancy === 1) {
            const dataToValidate = {
                title: draftVacancy.title ?? "",
                description: draftVacancy.description ?? "",
                workingMethodId: draftVacancy.workingMethodId ?? "",
                workdayTypeId: draftVacancy.workdayTypeId ?? "",
                stateId: draftVacancy.stateId ?? "",
                address: draftVacancy.address ?? "",
                limitDate: draftVacancy.limitDate ?? "",
            }

            const result = Step1VacancyFormchema.safeParse(dataToValidate)

            if (!result.success) {
                const errors: Record<string, string> = {}
                result.error.issues.forEach(e => errors[e.path[0] as string] = e.message)

                setErrorsVacancy(errors)
                return
            }
            clearErrorsVacancy()
            nextStepVacancy()

            return
        }

        if (stepFormVacancy === 2) {
            const result = Step2VacancyFormchema.safeParse({
                technologiesRequired: draftVacancy.technologiesRequired ?? [],
            })

            if (!result.success) {
                const errors: Record<string, string> = {}
                result.error.issues.forEach(e => errors[e.path[0] as string] = e.message)

                setErrorsVacancy(errors)
                return
            }

            clearErrorsVacancy()
            setShowConfirmModal(true)
        }
    }

    return {
        stepFormVacancy,
        draftVacancy,

        showConfirmModal,
        setShowConfirmModal,

        handleNext,
        previousStepVacancy,

        setErrorsVacancy,
        clearRegisterVacancy
    }
}
