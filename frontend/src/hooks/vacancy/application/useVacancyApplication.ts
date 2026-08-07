import { addApplication } from "@/actions/vacancy/application/add-application.action"
import { useFormStatus } from "../../form/useFormStatus"
import { useVacancyInteractionStore } from "@/stores/vacancyInteractionStore"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema"
import { ApplicationStatus } from "@/schemas/enums.schema"
import { useState } from "react"
import { handleApplication } from "@/actions/vacancy/application/handle-application.action"
import { useQueryClient } from "@tanstack/react-query"

type useVacancyApplicationParams = {
    publicId: Vacancy['publicId']
    onSuccess?: (msg: string) => void
    onError?: (msg: string) => void
}

export const useVacancyApplication = ({ publicId, onSuccess, onError }: useVacancyApplicationParams) => {
    const queryClient = useQueryClient()

    const applyToVacancy = useVacancyInteractionStore(store => store.applyToVacancy)
    const rollbackApplyToVacancy = useVacancyInteractionStore(store => store.rollbackApplyToVacancy)

    const addLoadingState = useFormStatus()
    const handleApplicationLoadingState = useFormStatus()

    const [errorHandleApplication, setErrorHandleApplication] = useState<string | null>(null)
    const [sucessHandleApplication, setSuccessHandleApplication] = useState<string | null>(null)

    const applicationStatus = useVacancyInteractionStore(store => store.VacancyInteractions[publicId]?.applicationStatus) ?? null

    const handleAddApplication = async () => {
        if (addLoadingState.loading) return

        addLoadingState.startLoading()

        applyToVacancy(publicId)

        const res = await addApplication(publicId)

        if (res.success) {
            onSuccess?.(res.success)
        }

        if (res.error) {
            rollbackApplyToVacancy(publicId)

            onError?.(res.error)
            addLoadingState.stopLoading()
            return
        }

        addLoadingState.stopLoading()
    }

    const handleApplicationStatus = async (applicationId: VacancyApplication['id'], currentStatus: ApplicationStatus, nextStatus: ApplicationStatus) => {
        if (handleApplicationLoadingState.loading) return

        setErrorHandleApplication(null)
        setSuccessHandleApplication(null)

        handleApplicationLoadingState.startLoading()

        const res = await handleApplication(publicId, applicationId, currentStatus, nextStatus)

        if (res.success) {
            setSuccessHandleApplication(res.success)
            await queryClient.invalidateQueries({
                queryKey: ['vacancyApplications', publicId],
                refetchType: 'active'
            })
        }

        if (res.error) {
            setErrorHandleApplication(res.error)
            handleApplicationLoadingState.stopLoading()
            return
        }

        handleApplicationLoadingState.stopLoading()
    }

    return {
        applicationStatus,

        addApplication: {
            handleAddApplication,
            loading: addLoadingState.loading
        },

        handleApplication: {
            handleApplicationStatus,
            loading: handleApplicationLoadingState.loading,
            error: errorHandleApplication,
            success: sucessHandleApplication
        }
    }
}
