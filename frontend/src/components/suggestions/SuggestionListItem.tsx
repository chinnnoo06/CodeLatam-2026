import { TopUserSuggestion } from '@/schemas/social/suggestions/suggestions.schema'
import { getProfilePhotoUrl } from '@/utils/media'
import { generateProfileSlug } from '@/utils/format'
import { BriefcaseIcon, CheckBadgeIcon, UsersIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import { Link } from '@/lib/I18n/navigation'
import { FollowButton } from '../profile/user/follow/FollowButton'

export const SuggestionListItem = ({ suggestedUser }: { suggestedUser: TopUserSuggestion }) => {
    const hasVacancies = suggestedUser.role === 'company'
        && suggestedUser.activeVacanciesCount !== null
        && suggestedUser.activeVacanciesCount > 0

    return (
        <div className="group flex items-center gap-5 px-5 py-5  hover:bg-[#262626]/5 transition-colors duration-200">
            <Link
                href={`/profile/${generateProfileSlug(suggestedUser.userName, suggestedUser.publicId)}`}
                className="flex items-center gap-2 min-w-0 w-full"
            >
                <Image
                    width={80}
                    height={80}
                    src={getProfilePhotoUrl(suggestedUser.profilePhoto, suggestedUser.role)}
                    alt='Foto de Perfil'
                    className="shrink-0 w-11 h-11 rounded-full object-cover ring-1 ring-[#262626]/10"
                    priority
                />

                <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1 min-w-0">
                        <p className="truncate text-xs lg:text-sm font-medium leading-tight text-[#262626]/85 group-hover:text-[#262626]">
                            @{suggestedUser.userName}
                        </p>

                        {suggestedUser.role === "company" && (
                            <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0" />
                        )}
                    </div>

                    <p className="truncate text-[11px] lg:text-xs text-[#262626]/60 mt-0.5">
                        {suggestedUser.name}
                    </p>

                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] lg:text-[11px] text-[#262626]/50 min-w-0">
                        {suggestedUser.mutualFollows > 0 ? (
                            <>
                                <UsersIcon className="w-3 h-3 shrink-0 stroke-2 text-[#F2A922]" />
                                <span className="truncate">{suggestedUser.mutualFollows} en común</span>
                            </>
                        ) : hasVacancies ? (
                            <>
                                <BriefcaseIcon className="w-3 h-3 shrink-0 stroke-2 text-[#F2A922]" />
                                <span className="truncate">
                                    {suggestedUser.activeVacanciesCount} {suggestedUser.activeVacanciesCount === 1 ? 'vacante' : 'vacantes'}
                                </span>
                            </>
                        ) : (
                            <span className="truncate uppercase tracking-wide font-medium">
                                {suggestedUser.role === "company" ? "Empresa" : "Sugerido para ti"}
                            </span>
                        )}
                    </span>
                </div>
            </Link>

            <div className="w-1/3 shrink-0">
                <FollowButton
                    publicId={suggestedUser.publicId}
                    followStatus={suggestedUser.followStatus}
                    userName={suggestedUser.userName}
                    fontSize="text-[10px] lg:text-xs"
                    isUserCarrousel={true}
                    isUserSideBar={true}
                />
            </div>
        </div>
    )
}
