import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { updateTechnologiesSkills } from '@/actions/user/candidate/update-technologies-skills.action'
import { Technology } from '@/schemas/catalog/catalog.schema'

export const useUpdateTechnologiesSkills = () => {
    const updateLoadingState = useFormStatus()
    const queryClient = useQueryClient()

    const [success, setSuccess] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleUpdateTechnologiesSkills = async (technologyIds: Technology['id'][]) => {
        if (updateLoadingState.loading) return

        setError(null)
        setSuccess(null)

        updateLoadingState.startLoading()

        const res = await updateTechnologiesSkills(technologyIds)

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
        handleUpdateTechnologiesSkills,
        loading: updateLoadingState.loading,
        error,
        success,
    }
}
