import { SuggestedCandidate, SuggestedCompany } from '@/schemas/social/suggestions/suggestions.schema'
import { getProfilePhotoUrl } from '@/utils/media'
import { BriefcaseIcon, CheckBadgeIcon, UsersIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import { FollowButton } from '../profile/user/follow/FollowButton'
import { Link } from '@/lib/I18n/navigation'
import { generateProfileSlug } from '@/utils/format'

type SocialUserCardProps = {
    suggestedUser: SuggestedCandidate | SuggestedCompany
    fullWidth?: boolean
}

export const SuggestionsUserCard = ({ suggestedUser, fullWidth = false }: SocialUserCardProps) => {
    return (
        <Link href={`/profile/${generateProfileSlug(suggestedUser.userName, suggestedUser.publicId)}`} className={`shrink-0 ${fullWidth ? "w-full" : "w-36 sm:w-40 lg:w-42"} flex flex-col items-center gap-5 p-5 rounded-lg border border-[#262626]/25 hover:border-[#F2A922]/80 transition-colors duration-300`}>
            <Image
                width={100}
                height={100}
                src={getProfilePhotoUrl(
                    suggestedUser.profilePhoto,
                    suggestedUser.role,
                )}
                alt='Foto de Perfil'
                className="shrink-0 w-18 h-18 lg:w-20 lg:h-20 rounded-full object-cover"
                priority
            />

            <div className="flex flex-col items-center w-full h-full">
                <div className="flex items-center justify-center gap-1 w-full min-w-0">
                    <p className="truncate text-center text-[10px] lg:text-sm font-medium leading-tight text-[#262626]/75 ">
                        @{suggestedUser.userName}
                    </p>

                    {suggestedUser.role === "company" && (
                        <CheckBadgeIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4  text-[#F2A922] shrink-0" />
                    )}
                </div>

                <p className="line-clamp-2 text-center text-xs lg:text-sm text-[#262626]/75">
                    {suggestedUser.name}
                </p>

            </div>

            <div className="flex flex-1 items-center">
                {suggestedUser.mutualFollows > 0 ? (
                    <span className="inline-flex items-center justify-center text-center gap-1 rounded-full bg-[#F2A922]/12 px-2.5 py-1 text-[10px] lg:text-xs font-medium text-[#9a6b0e] ">
                        <UsersIcon className="w-3 h-3 lg:w-3.5 lg:h-3.5  shrink-0 stroke-2" />
                        {suggestedUser.mutualFollows} en común
                    </span>
                ) : suggestedUser.role === "company" && 'activeVacanciesCount' in suggestedUser && suggestedUser.activeVacanciesCount > 0 ? (
                    <span className="inline-flex items-center justify-center text-center gap-1 rounded-full bg-[#F2A922]/12 px-2.5 py-1 text-[10px] lg:text-xs font-medium text-[#9a6b0e]">
                        <BriefcaseIcon className="w-3 h-3 lg:w-3.5 lg:h-3.5 shrink-0 stroke-2" />
                        {suggestedUser.activeVacanciesCount} {suggestedUser.activeVacanciesCount === 1 ? 'vacante' : 'vacantes'}
                    </span>
                ) : (
                    <span className="text-[10px] lg:text-xs text-center font-medium uppercase tracking-wide text-[#262626]/50 ">
                        {suggestedUser.role === "company" ? "Empresa" : "Sugerido para ti"}
                    </span>
                )}
            </div>

            <FollowButton publicId={suggestedUser.publicId} followStatus={suggestedUser.followStatus}
                fontSize="text-[10px] lg:text-xs" userName={suggestedUser.userName} isUserCarrousel={true}
            />
        </Link>
    )
}