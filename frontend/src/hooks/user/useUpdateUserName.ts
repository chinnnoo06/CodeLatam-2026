import { useState } from 'react'
import { useFormStatus } from '../form/useFormStatus'
import { updateUserName } from '@/actions/user/update-username.action'
import { UserNameForm } from '@/schemas/common/common.schema'

export const useUpdateUserName = () => {
    const updateLoadingState = useFormStatus()

    const [success, setSuccess] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleUpdateUserName = async (data: UserNameForm) => {
        if (updateLoadingState.loading) return

        setError(null)
        setSuccess(null)

        updateLoadingState.startLoading()

        const res = await updateUserName(data)

        if (res.error) setError(res.error)
        if (res.success) setSuccess(res.success)

        updateLoadingState.stopLoading()
    }

    return {
        handleUpdateUserName,
        loading: updateLoadingState.loading,
        error,
        success,
    }
}
