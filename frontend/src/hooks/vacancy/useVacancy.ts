import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { deleteVacancy } from "@/actions/vacancy/delete-vacancy.action";
import { useFormStatus } from "../form/useFormStatus";
import { addVacancy } from "@/actions/vacancy/add-vacancy.action";
import { updateLimitDate } from "@/actions/vacancy/update-limitData.action";
import { togglePausedVacancy } from "@/actions/vacancy/toggle-paused-vacancy.action";
import { Company } from "@/schemas/user/company/company.schema";
import { Vacancy } from "@/schemas/vacancy/vacancy.schema";
import { DraftVacancy, UpdateVacancyLimitDate } from "@/schemas/vacancy/vacancy.form.schema";

export const useVacancy = ({ publicId }: { publicId: Company['user']['publicId'] }) => {
    const queryClient = useQueryClient()

    const addStatus = useFormStatus()
    const deleteStatus = useFormStatus()
    const togglePausedStatus = useFormStatus()
    const updateLimitDateStatus = useFormStatus()

    const [errorAdd, setErrorAdd] = useState<string | null>(null)
    const [successAdd, setSuccessAdd] = useState<string | null>(null)

    const [errorDelete, setErrorDelete] = useState<string | null>(null)
    const [successDelete, setSuccessDelete] = useState<string | null>(null)

    const [errorPaused, setErrorPaused] = useState<string | null>(null)
    const [successPaused, setSuccessPaused] = useState<string | null>(null)

    const [errorUpdateLimitDate, setErrorUpdateLimitDate] = useState<string | null>(null)
    const [successUpdateLimitDate, setSuccessUpdateLimitDate] = useState<string | null>(null)

    const resetAndRefresh = async () => {
        await queryClient.resetQueries({
            queryKey: ['companyVacancies', publicId]
        })
    }

    const resetAndRefreshVacancy = async (vacancyPublicId: Vacancy['publicId']) => {
        await queryClient.invalidateQueries({
            queryKey: ['vacancy', vacancyPublicId]
        })
    }

    const handleAddVacancy = async (draftVacancy: Partial<DraftVacancy>) => {
        if (addStatus.loading) return

        setErrorAdd(null)
        setSuccessAdd(null)

        addStatus.startLoading()

        const res = await addVacancy(draftVacancy)

        addStatus.stopLoading()

        if (res.error) {
            setErrorAdd(res.error)
            return res
        }

        if (res.success) {
            setSuccessAdd(res.success)

            await resetAndRefresh()
        }

        return res
    }

    const handleDeleteVacancy = async (vacancyPublicId: Vacancy['publicId']) => {
        if (deleteStatus.loading) return

        setErrorDelete(null)
        setSuccessDelete(null)

        deleteStatus.startLoading()

        const res = await deleteVacancy(vacancyPublicId)

        deleteStatus.stopLoading()

        if (res.error) return setErrorDelete(res.error)

        queryClient.removeQueries({
            queryKey: ['vacancy', vacancyPublicId]
        })


        if (res.success) setSuccessDelete(res.success)

        await resetAndRefresh()
    }


    const handleUpdateLimitDate = async (data: UpdateVacancyLimitDate, vacancyPublicId: Vacancy['publicId']) => {
        if (updateLimitDateStatus.loading) return

        setErrorUpdateLimitDate(null)
        setSuccessUpdateLimitDate(null)

        updateLimitDateStatus.startLoading()

        const res = await updateLimitDate(vacancyPublicId, data)

        if (res.error) setErrorUpdateLimitDate(res.error)

        if (res.success) setSuccessUpdateLimitDate(res.success)

        await resetAndRefreshVacancy(vacancyPublicId)
        await resetAndRefresh()

        updateLimitDateStatus.stopLoading()
    }

    const handlePausedStatusVacancy = async (isPaused: Vacancy['isPaused'], vacancyPublicId: Vacancy['publicId']) => {
        if (togglePausedStatus.loading) return

        setErrorPaused(null)
        setSuccessPaused(null)

        togglePausedStatus.startLoading()

        const nextState = !isPaused

        const res = await togglePausedVacancy(vacancyPublicId, nextState)

        if (res.error) setErrorPaused(res.error)

        if (res.success) setSuccessPaused(res.success)

        await resetAndRefreshVacancy(vacancyPublicId)
        await resetAndRefresh()

        togglePausedStatus.stopLoading()
    }

    return {
        addVacancy: {
            handleAddVacancy,
            loading: addStatus.loading,
            error: errorAdd,
            success: successAdd
        },

        deleteVacancy: {
            handleDeleteVacancy,
            loading: deleteStatus.loading,
            error: errorDelete,
            success: successDelete
        },

        togglePausedVacancy: {
            handlePausedStatusVacancy,
            loading: togglePausedStatus.loading,
            error: errorPaused,
            success: successPaused
        },

        updateVacancyLimitDate: {
            handleUpdateLimitDate,
            loading: updateLimitDateStatus.loading,
            error: errorUpdateLimitDate,
            success: successUpdateLimitDate
        }
    }
}
