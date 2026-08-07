import { useState } from 'react'
import { useFormStatus } from '../../form/useFormStatus'
import { updateNotificationPreferences } from '@/actions/social/notification/update-notification-preferences.action'
import { NotificationPreferencesFormValues } from '@/schemas/social/notification/notification.form.schema'
import { NonAdminUserRole } from '@/schemas/enums.schema'

export const useUpdateNotificationPreferences = ({ role }: { role: NonAdminUserRole }) => {
    const updateLoadingState = useFormStatus()

    const [success, setSuccess] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleUpdateNotificationPreferences = async (data: NotificationPreferencesFormValues) => {
        if (updateLoadingState.loading) return

        setError(null)
        setSuccess(null)

        updateLoadingState.startLoading()

        const res = await updateNotificationPreferences(role, data)

        if (res.error) setError(res.error)
        if (res.success) setSuccess(res.success)

        updateLoadingState.stopLoading()
    }

    return {
        handleUpdateNotificationPreferences,
        loading: updateLoadingState.loading,
        error,
        success,
    }
}
