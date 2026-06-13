"use client"

import { Squares2X2Icon, DocumentPlusIcon, BookmarkIcon, BriefcaseIcon } from "@heroicons/react/24/outline"
import { ContentTabs } from "../../ui/ContentTabs"
import { CompanyProfileProps } from "./compant.type"
import { ProfilePublications } from "../user/publications/ProfilePublications"
import { ProfileFavoritePublications } from "../user/publications/ProfileFavoritePublications"
import { CompanyProfileVacancies } from "./CompanyProfileVacancies"

export const CompanyProfileContent = ({ profile, isOwner = false }: CompanyProfileProps) => {
  return (
    <div className='mt-4'>
      <ContentTabs
        defaultTab="publications"
        queryKey="show"
        navigateMode="client"
        tabs={[
          {
            key: "publications",
            label: "PUBLICACIONES",
            icon: <Squares2X2Icon className="w-4 h-4 sm:w-3.5 sm:h-3.5 lg:w-4.5 lg:h-4.5" />,
            content: (
              <div className="pt-4">
                <ProfilePublications publicId={profile.user.publicId} />
              </div>
            )
          },
          ...(isOwner
            ? [{
              key: "favPosts",
              label: "PUBLICACIÓNES FAVORITAS",
              icon: <BookmarkIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5 lg:w-4.5 lg:h-4.5" />,
              content: (
                <div className="pt-4">
                  <ProfileFavoritePublications />
                </div>
              )
            }]
            : []),
          ...(!isOwner
            ? [{
              key: "vacancies",
              label: "EMPLEOS",
              icon: <BriefcaseIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5 lg:w-4.5 lg:h-4.5" />,
              content: (
                <div className="pt-4">
                  <CompanyProfileVacancies publicId={profile.user.publicId} />
                </div>
              )
            }]
            : []),
          ...(isOwner
            ? [{
              key: "newPost",
              label: "NUEVA PUBLICACIÓN",
              icon: <DocumentPlusIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5 lg:w-4.5 lg:h-4.5" />,
              href: "/publication/new"
            }]
            : [])
        ]}
      />
    </div>

  )
}
