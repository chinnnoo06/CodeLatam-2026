import { useState } from 'react'
import { useFormStatus } from '../../form/useFormStatus'
import { deleteCv } from '@/actions/user/candidate/delete-cv.action'
import { updateCv } from '@/actions/user/candidate/update-cv.action'

export const useUpdateCv = () => {
    const removeLoadingState = useFormStatus()
    const updateLoadingState = useFormStatus()

    const [successRemove, setSuccessRemove] = useState<string | null>(null)
    const [errorRemove, setErrorRemove] = useState<string | null>(null)

    const [successUpdate, setSuccessUpdate] = useState<string | null>(null)
    const [errorUpdate, setErrorUpdate] = useState<string | null>(null)

    const handleRemoveCv = async () => {
        if (removeLoadingState.loading) return

        setErrorRemove(null)
        setSuccessRemove(null)

        removeLoadingState.startLoading()

        const res = await deleteCv()

        if (res.error) setErrorRemove(res.error)
        if (res.success) setSuccessRemove(res.success)

        removeLoadingState.stopLoading()
    }

    const handleUpdateCv = async (cvFile: File) => {
        if (updateLoadingState.loading) return

        setErrorUpdate(null)
        setSuccessUpdate(null)

        updateLoadingState.startLoading()

        const res = await updateCv(cvFile)

        if (res.error) setErrorUpdate(res.error)
        if (res.success) setSuccessUpdate(res.success)

        updateLoadingState.stopLoading()
    }

    return {
        removeCv: {
            handleRemoveCv,
            loading: removeLoadingState.loading,
            error: errorRemove,
            success: successRemove
        },

        updateCv: {
            handleUpdateCv,
            loading: updateLoadingState.loading,
            error: errorUpdate,
            success: successUpdate
        },
    }
}
