import { AcademicCapIcon, DocumentTextIcon, GlobeAltIcon, LinkIcon } from "@heroicons/react/24/outline"
import { CandidateProfileProps } from './types/candidate.type'
import { getCvUrl, getProfilePhotoUrl } from "@/utils/media"
import { ProfileHeaderBase } from "../user/ProfileHeaderBase"
import { ProfileStasts } from "@/schemas/profile/profile.schema"
import { FollowStatus } from "@/schemas/social/follow/follow.schema"

type CandidateProfileHeaderProps = CandidateProfileProps & {
  stats: ProfileStasts,
  followStatus: FollowStatus
}

export const CandidateProfileHeader = ({ profile, isOwner = false, stats, followStatus }: CandidateProfileHeaderProps) => {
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
      name={`${profile.name} ${profile.surname}`}
      description={profile.aboutMe}
      actionsRight={
        <>
          {profile.githubUrl && (
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#262626]/75 hover:text-[#F2A922] transition-colors">
              <LinkIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
              <span className="hidden small:inline text-sm lg:text-base">GitHub</span>
            </a>
          )}
          {profile.portfolioUrl && (
            <a href={profile.portfolioUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#262626]/75 hover:text-[#F2A922] transition-colors">
              <GlobeAltIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
              <span className="hidden small:inline text-sm lg:text-base">Portafolio</span>
            </a>
          )}
          {profile.cv && (
            <a href={getCvUrl(profile.cv)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#262626]/75 hover:text-[#F2A922] transition-colors">
              <DocumentTextIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" /> 
              <span className="hidden small:inline text-sm lg:text-base">CV</span>
            </a>
          )}
        </>
      }
    >
      {profile.university.id !== 55 && (
        <div className="flex flex-col mt-1">
          <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[#262626]/75 text-sm lg:text-base text-center sm:text-left">
            <AcademicCapIcon className="hidden sm:flex w-4 h-4 lg:w-4.5 lg:h-4.5" />
            <span>{profile.university.name}</span>
          </div>
        </div>
      )}
    </ProfileHeaderBase>

  )
}