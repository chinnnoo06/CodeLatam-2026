import { useState } from 'react'
import { useFormStatus } from '../../form/useFormStatus'
import { updateCompanyProfile } from '@/actions/user/company/update-company-profile.action'
import { UpdateCompanyForm } from '@/schemas/user/company/company.form.schema'

export const useUpdateCompanyProfile = () => {
    const updateLoadingState = useFormStatus()

    const [success, setSuccess] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleUpdateCompanyProfile = async (data: UpdateCompanyForm) => {
        if (updateLoadingState.loading) return

        setError(null)
        setSuccess(null)

        updateLoadingState.startLoading()

        const res = await updateCompanyProfile(data)

        if (res.error) setError(res.error)
        if (res.success) setSuccess(res.success)

        updateLoadingState.stopLoading()
    }

    return {
        handleUpdateCompanyProfile,
        loading: updateLoadingState.loading,
        error,
        success,
    }
}
