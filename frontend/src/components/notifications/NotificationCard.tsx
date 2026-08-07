import { Notification } from '@/schemas/social/notification/notification.schema'
import { formatTimeAgo } from '@/utils/format'
import { getProfilePhotoUrl } from '@/utils/media'
import { getNotificationContent, getNotificationText } from '@/utils/notification'
import { surfaceInteractive } from '@/utils/styles/surface'
import { CheckBadgeIcon, EllipsisHorizontalIcon, InformationCircleIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import { ModalTrigger } from '../ui/ModalTrigger'

export const NotificationCard = ({ notification }: { notification: Notification }) => {
  const content = getNotificationContent(notification)

  return (
    <div className={`flex justify-between gap-5 w-full p-5 hover:bg-[#F3F3F3] ${surfaceInteractive} `}>
      <div className='flex items-start text-start gap-2 min-w-0 cursor-pointer'>
        {notification.actor ? (
          <Image
            width={100}
            height={100}
            src={getProfilePhotoUrl(
              notification.actor.profilePhoto,
              notification.actor.role,
            )}
            alt='Foto de Perfil'
            className="shrink-0 w-9 h-9 lg:w-10 lg:h-10 rounded-full object-cover "
            priority
          />
        ) : (
          <div className="shrink-0 flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-[#F2A922]/10">
            <InformationCircleIcon className="w-5 h-5 lg:w-5.5 lg:h-5.5 text-[#F2A922] stroke-2" />
          </div>
        )}

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1 min-w-0">
            <p title={notification.actor?.userName ?? "Sistema"} className="truncate text-xs lg:text-sm font-medium leading-tight text-[#262626]/75">
              {notification.actor?.userName ?? "Sistema"}
            </p>

            {notification.actor?.role === "company" && (
              <CheckBadgeIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#F2A922] shrink-0 " />
            )}
          </div>

          <p className={`text-sm lg:text-base leading-snug ${notification.isRead ? "font-normal text-[#262626]/75" : "font-medium text-[#262626]"}`}>
            {getNotificationText(notification)}
          </p>

          {content && (
            <p className="line-clamp-2 border-l-2 border-[#262626]/15 pl-2 text-xs lg:text-sm leading-snug text-[#262626]/50">
              {content}
            </p>
          )}

          <span className="text-xs lg:text-sm text-[#262626]/50">
            {formatTimeAgo(notification.createdAt)}
          </span>
        </div>
      </div>

      <ModalTrigger
        renderTrigger={(onOpen) => (
          <button
            onClick={onOpen}
            aria-label="Opciones de notificaciones"
            className="text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
          >
            <EllipsisHorizontalIcon className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        )}
      >
        {(onClose, isOpen) => (
          <></>
        )}
      </ModalTrigger>
    </div>
  )
}
