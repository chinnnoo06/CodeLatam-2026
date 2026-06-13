import Image from 'next/image'
import { getProfilePhotoUrl } from '@/utils/media'
import { CheckBadgeIcon } from '@heroicons/react/24/outline'
import { useRouter } from '@/lib/I18n/navigation'
import { generateProfileSlug } from '@/utils/format'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'

type VacancyCompanyInfoProps = {
    company: Vacancy['company'],
    isAuthor?: Vacancy['isAuthor'],
    onCloseModal?: () => void
}

export const VacancyCompanyInfo = ({ company, isAuthor = false, onCloseModal }: VacancyCompanyInfoProps) => {
    const router = useRouter()

    const handleGoProfile = () => {
        const url = isAuthor ? '/my-profile' : `/profile/${generateProfileSlug(company.user.userName, company.user.publicId)}`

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
        <div className="flex items-center gap-4 min-w-0 cursor-pointer" onClick={handleGoProfile}>
            <Image
                width={100}
                height={100}
                src={getProfilePhotoUrl(
                    company.user.profilePhoto,
                    company.user.role,
                )}
                alt='Foto de Perfil'
                className='shrink-0 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full object-cover'
                priority
            />

            <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1">
                    <span className="text-xs lg:text-sm font-medium text-[#262626]/75 truncate">
                        {company.user.userName}
                    </span>
                    <CheckBadgeIcon className="w-4 h-4 text-[#F2A922] shrink-0" />
                </div>

                <p className="text-xs lg:text-sm text-[#262626]/75 truncate mt-0.5">
                    {company.name}
                </p>
            </div>
        </div>
    )
}
