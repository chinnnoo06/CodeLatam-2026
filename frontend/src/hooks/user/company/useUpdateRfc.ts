import { useState } from 'react'
import { useFormStatus } from '../../form/useFormStatus'
import { updateRfc } from '@/actions/user/company/update-rfc.action'
import { UpdateRfcForm } from '@/schemas/user/company/company.form.schema'

export const useUpdateRfc = () => {
    const updateLoadingState = useFormStatus()

    const [success, setSuccess] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleUpdateRfc = async (data: UpdateRfcForm) => {
        if (updateLoadingState.loading) return

        setError(null)
        setSuccess(null)

        updateLoadingState.startLoading()

        const res = await updateRfc(data)

        if (res.error) setError(res.error)
        if (res.success) setSuccess(res.success)

        updateLoadingState.stopLoading()
    }

    return {
        handleUpdateRfc,
        loading: updateLoadingState.loading,
        error,
        success,
    }
}
