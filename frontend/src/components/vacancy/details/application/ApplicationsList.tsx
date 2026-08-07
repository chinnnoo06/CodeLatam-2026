import { SearchUsersBar } from "@/components/ui/SearchUsersBar"
import { Spinner } from "@/components/ui/Spinner"
import { useGetVacancyApplications } from "@/hooks/vacancy/application/useGetVacancyApplications"
import { useRouter } from "@/lib/I18n/navigation"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { generateProfileSlug } from "@/utils/format"
import { getProfilePhotoUrl } from "@/utils/media"
import Image from "next/image"
import { useMemo, useState } from "react"
import { ApplicationStatusTabs } from "./ApplicationStatusTabs"
import { ApplicationStatus } from "@/schemas/enums.schema"
import { ApplicationActions } from "./ApplicationActions"
import { useContainerInfiniteScroll } from "@/hooks/ui/useContainerInfiniteScroll"
import { useGetApplicationChatPreviews } from "@/hooks/vacancy/application/chat/useGetApplicationChatPreviews"
import { CompanyChatButton } from "./chat/CompanyChatButton"
import { UserInfo } from "@/components/ui/UserInfo"
import { useSearch } from "@/hooks/ui/useSearch.ts"

type ApplicationsListProps = {
  vacancy: {
    publicId: Vacancy['publicId']
    isAuthor: Vacancy['isAuthor']
  },
  isModal: boolean
  onCloseModal?: () => void
}

export const ApplicationsList = ({ vacancy, isModal, onCloseModal }: ApplicationsListProps) => {
  const [status, setStatus] = useState<ApplicationStatus | "all">("all")

  const { searchTerm, setSearchTerm, debouncedSearch } = useSearch()
  const { applications, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetVacancyApplications({ vacancyPublicId: vacancy.publicId, searchTerm: debouncedSearch, status: status === "all" ? undefined : status })
  const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: applications.length, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm: debouncedSearch })

  const acceptedApplications = useMemo(() => applications.filter(a => a.status === "accepted"), [applications])
  const applicationIds = useMemo(() =>
    acceptedApplications
      .filter(a => a.chatPreview?.status === 'active')
      .map(a => a.id)
    , [acceptedApplications])

  const { unreadMap, statusMap, markAsRead } = useGetApplicationChatPreviews({ vacancyPublicId: vacancy.publicId, applicationIds })

  return (
    <div className="flex flex-col h-[70vh] lg:h-full min-h-0 border-t border-[#262626]/25 ">

      <ApplicationStatusTabs activeStatus={status} onStatusChange={(status) => {
        setStatus(status)
      }} />

      <div className="px-5 py-5 shrink-0">
        <SearchUsersBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto h-full px-5" onScroll={handleScroll} >

        {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
          <div className="flex flex-col gap-2 h-full">
            {applications.length ? (
              <>
                {applications.map(application => (

                  <div key={application.id}
                    className="flex flex-col sm:flex-row justify-between sm:items-center gap-5 p-2 border border-[#262626]/25 rounded-lg hover:bg-[#262626]/5 transition-colors duration-300"
                  >
                    <UserInfo user={{
                      publicId: application.candidate.user.publicId,
                      userName: application.candidate.user.userName,
                      profilePhoto: application.candidate.user.profilePhoto,
                      name: application.candidate.name,
                      role: application.candidate.user.role,
                    }} isOwner={false} onCloseModal={onCloseModal}/>

                    <div className="flex items-center gap-2 shrink-0">
                      <ApplicationActions
                        vacancyPublicId={vacancy.publicId}
                        application={{
                          id: application.id,
                          status: application.status,
                          candidate: application.candidate,
                        }}
                        isModal={isModal}
                      />

                      {application.status === "accepted" && application.chatPreview && (
                        <CompanyChatButton
                          vacancy={{
                            publicId: vacancy.publicId,
                            isAuthor: vacancy.isAuthor,
                          }}
                          application={{
                            id: application.id,
                            candidate: application.candidate,
                            chatPreview: {
                              id: application.chatPreview.id,
                              status: statusMap.get(application.id) ?? application.chatPreview.status,
                              hasUnreadMessages: unreadMap.get(application.id) ?? application.chatPreview.hasUnreadMessages,
                            }
                          }}
                          onOpen={() => markAsRead(application.chatPreview!.id)}
                          isModal={isModal}
                          onCloseModal={onCloseModal}
                        />
                      )}
                    </div>
                  </div>
                ))}

                {isFetchingNextPage && (
                  <div className="py-2">
                    <Spinner dotSize="w-2 h-2" />
                  </div>
                )}
              </>
            ) : (
              <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
                No hay usuarios postulados
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}