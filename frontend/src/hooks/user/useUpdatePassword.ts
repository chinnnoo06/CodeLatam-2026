import { useState } from 'react'
import { useFormStatus } from '../form/useFormStatus'
import { updatePassword } from '@/actions/user/update-password.action'
import { UpdatePasswordForm } from '@/schemas/auth/password.schema'

export const useUpdatePassword = () => {
    const updateLoadingState = useFormStatus()

    const [success, setSuccess] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleUpdatePassword = async (data: UpdatePasswordForm) => {
        if (updateLoadingState.loading) return

        setError(null)
        setSuccess(null)

        updateLoadingState.startLoading()

        const res = await updatePassword(data)

        if (res.error) setError(res.error)
        if (res.success) setSuccess(res.success)

        updateLoadingState.stopLoading()
    }

    return {
        handleUpdatePassword,
        loading: updateLoadingState.loading,
        error,
        success,
    }
}
