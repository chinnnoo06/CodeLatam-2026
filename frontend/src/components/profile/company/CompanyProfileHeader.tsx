import { BuildingOfficeIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import { CompanyProfileProps } from "./types/company.type";
import { formatDateText } from "@/utils/format";
import { getProfilePhotoUrl } from "@/utils/media";
import { ProfileHeaderBase } from "../user/ProfileHeaderBase";
import { ProfileStasts } from "@/schemas/profile/profile.schema";
import { FollowStatus } from "@/schemas/social/follow/follow.schema";

type CompanyProfileHeaderProps = CompanyProfileProps & {
    stats: ProfileStasts,
    followStatus: FollowStatus
}

export const CompanyProfileHeader = ({ profile, isOwner = false, stats, followStatus }: CompanyProfileHeaderProps) => {
    const photoUrl = getProfilePhotoUrl(
        profile.user.profilePhoto,
        profile.user.role
    );

    return (
        <ProfileHeaderBase
            profileUser={profile.user}
            isOwner={isOwner}
            stats={stats}
            followStatus={followStatus}
            photoUrl={photoUrl}
            username={profile.user.userName}
            name={profile.name}
            description={
                <>
                    <p>{profile.description}</p>
                    <p className="mt-2">Desde {formatDateText(profile.creationDate)}</p>
                </>
            }
            actionsRight={
                <>
                    {profile.webSiteUrl && (
                        <a href={profile.webSiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#262626]/75 hover:text-[#F2A922] transition-colors">
                            <GlobeAltIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
                            <span className="hidden small:inline text-sm lg:text-base">Sitio Web</span>
                        </a>
                    )}
                </>
            }
        >
            <div className="flex flex-col mt-1">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[#262626]/75 text-sm lg:text-base text-center sm:text-left">
                    <BuildingOfficeIcon className="hidden sm:flex w-4 h-4 lg:w-4.5 lg:h-4.5" />
                    <span>{profile.sector.name} - {profile.companySize.name}</span>
                </div>
            </div>
        </ProfileHeaderBase>
    )
}
