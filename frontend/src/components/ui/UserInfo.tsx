import { useRouter } from '@/lib/I18n/navigation'
import { User } from '@/schemas/user/user.schema'
import { generateProfileSlug } from '@/utils/format'
import { getProfilePhotoUrl } from '@/utils/media'
import { CheckBadgeIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'

type UserInfoProps = {
    user: Omit<User, 'id'>
    isOwner: boolean,
    onCloseModal?: () => void
}

export const UserInfo = ({ user, isOwner, onCloseModal }: UserInfoProps) => {
    const router = useRouter()

    const handleGoProfile = () => {
        const url = isOwner ? '/my-profile' : `/profile/${generateProfileSlug(user.userName, user.publicId)}`

        if (onCloseModal) {
            setTimeout(() => {
                router.push(url)
                window.scrollTo(0, 0)
            }, 50)
            onCloseModal()
        } else {
            router.push(url)
        }
    }

    return (
        <button type='button' onClick={handleGoProfile} className="flex items-center text-start gap-2 min-w-0 cursor-pointer">
            <Image
                width={100}
                height={100}
                src={getProfilePhotoUrl(
                    user.profilePhoto,
                    user.role,
                )}
                alt='Foto de Perfil'
                className="shrink-0 w-9 h-9 lg:w-10 lg:h-10 rounded-full object-cover "
                priority
            />

            <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1 min-w-0">
                    <p title={user.userName} className="truncate text-xs lg:text-sm font-medium leading-tight text-[#262626]/75">
                        {user.userName}
                    </p>

                    {user.role === "company" && (
                        <CheckBadgeIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#F2A922] shrink-0 " />
                    )}
                </div>

                <p className="text-xs lg:text-sm truncate mt-0.5 text-[#262626]/75">
                    {user.name}
                </p>
            </div>
        </button>
    )
}