import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useFormStatus } from '../../form/useFormStatus'
import { updateCandidateProfile } from '@/actions/user/candidate/update-candidate-profile.action'
import { UpdateCandidateForm } from '@/schemas/user/candidate/candidate.form.schema'

export const useUpdateCandidateProfile = () => {
    const updateLoadingState = useFormStatus()
    const queryClient = useQueryClient()

    const [success, setSuccess] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleUpdateCandidateProfile = async (data: UpdateCandidateForm) => {
        if (updateLoadingState.loading) return

        setError(null)
        setSuccess(null)

        updateLoadingState.startLoading()

        const res = await updateCandidateProfile(data)

        if (res.error) setError(res.error)

        if (res.success) {
            setSuccess(res.success)
            await queryClient.resetQueries({
                queryKey: ['recommendedVacancies']
            })
        }

        updateLoadingState.stopLoading()
    }

    return {
        handleUpdateCandidateProfile,
        loading: updateLoadingState.loading,
        error,
        success,
    }
}
