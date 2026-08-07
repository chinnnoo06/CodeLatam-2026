"use client"

import { Squares2X2Icon, DocumentPlusIcon, BookmarkIcon, BriefcaseIcon } from "@heroicons/react/24/outline"
import { ContentTabs } from "../../ui/ContentTabs"
import { CompanyProfileProps } from "./types/company.type"
import { ProfilePublications } from "../user/publications/ProfilePublications"
import { ProfileFavoritePublications } from "../user/publications/ProfileFavoritePublications"
import { CompanyProfileVacancies } from "./CompanyProfileVacancies"
import { surface } from "@/utils/styles/surface"

type CompanyProfileContentWithHeaderProps = CompanyProfileProps & {
  header?: React.ReactNode
}

export const CompanyProfileContent = ({ profile, isOwner = false, header }: CompanyProfileContentWithHeaderProps) => {
  return (
    <ContentTabs
      defaultTab="publications"
      queryKey="show"
      navigateMode="client"
      header={header}
      tabs={[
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
        ...(!isOwner
          ? [{
            key: "vacancies",
            label: "EMPLEOS",
            icon: <BriefcaseIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
            // Sin superficie propia: cada VacancyCard ya es una, envolverlas
            // sería blanco sobre blanco.
            content: (
              <div className="mt-5">
                <CompanyProfileVacancies publicId={profile.user.publicId} />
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
