import { useState } from "react";
import { InfiniteData, QueryKey, useQueryClient } from "@tanstack/react-query";
import { useFormStatus } from "@/hooks/form/useFormStatus";
import { Notification } from "@/schemas/social/notification/notification.schema";
import { deleteNotification } from "@/actions/social/notification/delete-notification-action";
import { markNotificationAsRead } from "@/actions/social/notification/mark-notification-as-read-action";
import { markAllNotificationsAsRead } from "@/actions/social/notification/mark-all-notifications-as-read-action";
import { NotificationsResponse } from "@/schemas/social/notification/notification.response.schema";
import { UnreadCount } from "@/schemas/common/common.schema";

type UseNotificationParams = {
    unreadOnly: boolean
}

export const useNotification = ({ unreadOnly }: UseNotificationParams) => {
    const queryClient = useQueryClient()

    // La lista que el usuario está viendo se actualiza a mano para que el cambio
    // sea instantáneo; la otra está inactiva y se reconstruye al entrar a ella.
    const activeKey: QueryKey = ['notifications', unreadOnly]
    const inactiveKey: QueryKey = ['notifications', !unreadOnly]

    const deleteStatus = useFormStatus()
    const markAsReadStatus = useFormStatus()
    const markAllAsReadStatus = useFormStatus()

    const [errorDelete, setErrorDelete] = useState<string | null>(null)
    const [successDelete, setSuccessDelete] = useState<string | null>(null)

    const [errorMarkAsRead, setErrorMarkAsRead] = useState<string | null>(null)

    const [errorMarkAllAsRead, setErrorMarkAllAsRead] = useState<string | null>(null)
    const [successMarkAllAsRead, setSuccessMarkAllAsRead] = useState<string | null>(null)

    const updateActiveCache = (updater: (notifications: Notification[]) => Notification[]) => {
        queryClient.setQueryData<InfiniteData<NotificationsResponse>>(
            activeKey,
            oldData => {
                if (!oldData) return oldData

                return {
                    ...oldData,
                    pages: oldData.pages.map(page => ({
                        ...page,
                        notifications: updater(page.notifications)
                    }))
                }
            }
        )
    }

    const refreshUnreadCount = () => {
        queryClient.invalidateQueries({
            queryKey: ['unreadNotificationsCount']
        })
    }

    const handleDeleteNotification = async (notificationId: Notification['id']) => {
        if (deleteStatus.loading) return

        setErrorDelete(null)
        setSuccessDelete(null)

        deleteStatus.startLoading()

        // Quitarla ya: no hace falta el servidor para saber cómo queda la lista.
        updateActiveCache(notifications => notifications.filter(notification => notification.id !== notificationId))

        const res = await deleteNotification(notificationId)

        deleteStatus.stopLoading()

        if (res.error) {
            // No podemos reinsertarla en su posición original, así que se reconstruye.
            await queryClient.resetQueries({ queryKey: activeKey })

            return setErrorDelete(res.error)
        }

        queryClient.resetQueries({ queryKey: inactiveKey })

        refreshUnreadCount()

        if (res.success) setSuccessDelete(res.success)
    }


    const handleMarkNotificationAsRead = async (notificationId: Notification['id']) => {
        if (markAsReadStatus.loading) return

        setErrorMarkAsRead(null)

        markAsReadStatus.startLoading()

        const res = await markNotificationAsRead(notificationId)

        markAsReadStatus.stopLoading()

        if (res.error) return setErrorMarkAsRead(res.error)

        // En la lista de no leídas se atenúa en lugar de desaparecer: quitarla en
        // el momento la haría saltar justo bajo el cursor del usuario.
        updateActiveCache(notifications => notifications.map(notification =>
            notification.id === notificationId ? { ...notification, isRead: true } : notification
        ))

        queryClient.resetQueries({ queryKey: inactiveKey })

        refreshUnreadCount()
    }

    const handleMarkAllNotificationsAsRead = async () => {
        if (markAllAsReadStatus.loading) return

        setErrorMarkAllAsRead(null)
        setSuccessMarkAllAsRead(null)

        markAllAsReadStatus.startLoading()

        const res = await markAllNotificationsAsRead()

        markAllAsReadStatus.stopLoading()

        if (res.error) return setErrorMarkAllAsRead(res.error)

        if (unreadOnly) {
            // La lista activa queda vacía: su paginación deja de tener sentido.
            await queryClient.resetQueries({ queryKey: activeKey })
        } else {
            updateActiveCache(notifications => notifications.map(notification => ({ ...notification, isRead: true })))
        }

        queryClient.resetQueries({ queryKey: inactiveKey })

        // Bajar el badge ya, y confirmar contra el servidor después.
        queryClient.setQueryData<UnreadCount>(['unreadNotificationsCount'], { count: 0 })

        refreshUnreadCount()

        if (res.success) setSuccessMarkAllAsRead(res.success)
    }

    return {

        deleteNotification: {
            handleDeleteNotification,
            loading: deleteStatus.loading,
            error: errorDelete,
            success: successDelete
        },

        markNotificationAsRead: {
            handleMarkNotificationAsRead,
            loading: markAsReadStatus.loading,
            error: errorMarkAsRead
        },

        markAllNotificationsAsRead: {
            handleMarkAllNotificationsAsRead,
            loading: markAllAsReadStatus.loading,
            error: errorMarkAllAsRead,
            success: successMarkAllAsRead
        }
    }
}
