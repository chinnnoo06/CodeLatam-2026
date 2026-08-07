"use client"

import { useGetNotifications } from "@/hooks/social/notification/useGetNotifications"
import { useWindowInfiniteScroll } from "@/hooks/ui/useWindowInfiniteScroll"
import { useNotificationsFilter } from "@/hooks/social/notification/useNotificationsFilter"
import { Spinner } from "../ui/Spinner"
import { NotificationCard } from "./NotificationCard"

export const Notifications = () => {
    const { unreadOnly } = useNotificationsFilter()

    const { notifications, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetNotifications({ unreadOnly })
    useWindowInfiniteScroll({ fetchNextPage, hasNextPage, isFetchingNextPage, itemsLength: notifications.length, })

    return (
        <div className='w-full h-full pt-5'>
            {isLoading ? (
                <div className='flex items-center justify-center min-h-[30vh]'>
                    <Spinner />
                </div>
            ) : (
                <div className={`flex flex-col min-h-[30vh] ${notifications.length === 0 && 'justify-center'}`}>
                    {notifications.length === 0 ? (
                        <div className="text-center py-20 text-[#262626]/75 text-sm lg:text-base">
                            {unreadOnly ? "No tienes notificaciones sin leer" : "No tienes notificaciones"}
                        </div>
                    ) : (
                        <>
                            <div className='flex flex-col gap-5 w-full min-h-[30vh]'>
                                {notifications.map((notification) => (
                                    <NotificationCard key={notification.id} notification={notification} />
                                ))
                                }
                            </div>

                            {isFetchingNextPage && (
                                <div className='flex items-center justify-center h-[10vh]'>
                                    <Spinner dotSize="w-2 h-2 lg:w-2.5 lg:h-2.5" />
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    )
}