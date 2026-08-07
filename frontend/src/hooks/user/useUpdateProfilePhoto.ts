import { useState } from 'react'
import { useFormStatus } from '../form/useFormStatus'
import { deleteProfilePhoto } from '@/actions/user/delete-profile-photo.action'
import { updateProfilePhoto } from '@/actions/user/update-profile-photo.action'

export const useUpdateProfilePhoto = () => {
    const removeLoadingState = useFormStatus()
    const updateLoadingState = useFormStatus()

    const [successRemove, setSuccessRemove] = useState<string | null>(null)
    const [errorRemove, setErrorRemove] = useState<string | null>(null)

    const [successUpdate, setSuccessUpdate] = useState<string | null>(null)
    const [errorUpdate, setErrorUpdate] = useState<string | null>(null)

    const handleRemovePhoto = async () => {
        if (removeLoadingState.loading) return

        setErrorRemove(null)
        setSuccessRemove(null)

        removeLoadingState.startLoading()

        const res = await deleteProfilePhoto()

        if (res.error) setErrorRemove(res.error)
        if (res.success) setSuccessRemove(res.success)

        removeLoadingState.stopLoading()
    }

    const handleUpdatePhoto = async (profilePhoto: File) => {
        if (updateLoadingState.loading) return

        setErrorUpdate(null)
        setSuccessUpdate(null)

        updateLoadingState.startLoading()

        const res = await updateProfilePhoto(profilePhoto)

        if (res.error) setErrorUpdate(res.error)
        if (res.success) setSuccessUpdate(res.success)

        updateLoadingState.stopLoading()
    }

    return {
        removePhoto: {
            handleRemovePhoto,
            loading: removeLoadingState.loading,
            error: errorRemove,
            success: successRemove
        },

        updatePhoto: {
            handleUpdatePhoto,
            loading: updateLoadingState.loading,
            error: errorUpdate,
            success: successUpdate
        },
    }
}
