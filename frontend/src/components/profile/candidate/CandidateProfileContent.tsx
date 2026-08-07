import { CodeBracketIcon, DocumentPlusIcon, Squares2X2Icon, BookmarkIcon } from '@heroicons/react/24/outline'
import { CandidateProfileProps } from './types/candidate.type'
import { CandidateProfileInfoDetails } from './CandidteProfileInfoDetails'
import { WorkExperiences } from './work-experiences/WorkExperiences'
import { ContentTabs } from '../../ui/ContentTabs'
import { ProfilePublications } from '../user/publications/ProfilePublications'
import { ProfileFavoritePublications } from '../user/publications/ProfileFavoritePublications'
import { Technology } from '@/schemas/catalog/catalog.schema'
import { WorkExperience } from '@/schemas/user/candidate/workExperience/workExperience.schema'
import { TechnologiesSkills } from './technologies-skills/TechnologiesSkills'
import { surface } from '@/utils/styles/surface'

type CandidateProfileContentProps = CandidateProfileProps & {
  workExperiences: WorkExperience[],
  technologiesSkills: Technology[],
  isCompany?: boolean
  header?: React.ReactNode
}

export const CandidateProfileContent = ({ profile, isOwner = false, isCompany = false, workExperiences, technologiesSkills, header }: CandidateProfileContentProps) => {
  return (
    <ContentTabs
      defaultTab="information"
      queryKey="show"
      navigateMode="client"
      header={header}
      tabs={[
        {
          key: "information",
          label: "INFORMACIÓN",
          icon: <CodeBracketIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
          content: (
            <div className="flex flex-col gap-5 mt-5">
              {(isOwner || isCompany) && (
                <CandidateProfileInfoDetails profile={profile} />
              )}

              <WorkExperiences
                isOwner={isOwner}
                workExperiences={workExperiences}
              />

              <TechnologiesSkills
                isOwner={isOwner}
                technologiesSkills={technologiesSkills}
              />
            </div>
          )
        },
        {
          key: "publications",
          label: "PUBLICACIONES",
          icon: <Squares2X2Icon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
          content: (
            <div className={`mt-5 overflow-hidden ${surface}`}>
              <ProfilePublications publicId={profile.user.publicId} />
            </div>
          )
        },
        ...(isOwner
          ? [{
            key: "favPosts",
            label: "PUBLICACIÓNES FAVORITAS",
            icon: <BookmarkIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
            content: (
              <div className={`mt-5 overflow-hidden ${surface}`}>
                <ProfileFavoritePublications />
              </div>
            )
          }]
          : []),
        ...(isOwner
          ? [{
            key: "newPost",
            label: "NUEVA PUBLICACIÓN",
            icon: <DocumentPlusIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
            href: "/publication/new"
          }]
          : [])
      ]}
    />
  )
}
