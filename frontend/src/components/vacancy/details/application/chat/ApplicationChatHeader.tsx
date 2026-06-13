import { useRouter } from "@/lib/I18n/navigation"
import { NonAdminUserRole } from "@/schemas/enums/role.schema"
import { generateProfileSlug } from "@/utils/format"
import { getProfilePhotoUrl } from "@/utils/media"
import { CheckBadgeIcon, XMarkIcon } from "@heroicons/react/24/outline"
import Image from "next/image"

type ApplicationChatHeaderProps = {
  user: {
    publicId: string
    role: NonAdminUserRole
    name: string,
    userName: string
    profilePhoto: string
  }
  onClose: () => void,
  onCloseModal?: () => void
}

export const ApplicationChatHeader = ({ user, onClose, onCloseModal }: ApplicationChatHeaderProps) => {

  const router = useRouter()

  const handleGoProfile = () => {
    const url = `/profile/${generateProfileSlug(user.userName, user.publicId)}`
          console.log(onCloseModal)
    if (onCloseModal) {

      setTimeout(() => {
        router.push(url)
      }, 50)
      onCloseModal()
    } else {
      router.push(url)
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 px-4 py-4 border-b border-[#262626]/25 rounded-t-xl">
      <div className="flex items-center gap-4 min-w-0 cursor-pointer" onClick={handleGoProfile}>
        <Image
          width={100}
          height={100}
          src={getProfilePhotoUrl(
            user.profilePhoto,
            user.role,
          )}
          alt='Foto de Perfil'
          className='shrink-0  w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full object-cover'
          priority
        />

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-xs lg:text-sm font-medium text-[#262626]/75 truncate">
              {user.userName}
            </span>
            <CheckBadgeIcon className="w-4 h-4 text-[#F2A922] shrink-0" />
          </div>

          <p className="text-xs lg:text-sm text-[#262626]/75 truncate mt-0.5">
            {user.name}
          </p>
        </div>
      </div>

      <button
        onClick={onClose}
        className="hover:text-[#F2A922] transition-colors duration-200 cursor-pointer"
      >
        <XMarkIcon className="w-5 h-5 lg:w-6 lg:h-6" />
      </button>
    </div>
  )
}
