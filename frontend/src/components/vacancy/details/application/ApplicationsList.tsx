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
import { ApplicationStatus } from "@/schemas/enums/status.schema"
import { ApplicationActions } from "./ApplicationActions"
import { useContainerInfiniteScroll } from "@/hooks/ui/useContainerInfiniteScroll"
import { useGetApplicationChatPreviews } from "@/hooks/vacancy/application/chat/useGetApplicationChatPreviews"
import { CompanyChatButton } from "./chat/CompanyChatButton"

type ApplicationsListProps = {
  vacancy: {
    publicId: Vacancy['publicId']
    isAuthor: Vacancy['isAuthor']
  },
  isModal: boolean
  onCloseModal?: () => void
}

export const ApplicationsList = ({ vacancy, isModal, onCloseModal }: ApplicationsListProps) => {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [status, setStatus] = useState<ApplicationStatus | "all">("all")

  const { applications, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetVacancyApplications({ vacancyPublicId: vacancy.publicId, searchTerm, status: status === "all" ? undefined : status })
  const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: applications.length, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm })

  const acceptedApplications = useMemo(() => applications.filter(a => a.status === "accepted"), [applications])
  const applicationIds = useMemo(() =>
    acceptedApplications
      .filter(a => a.chatPreview?.status === 'active')
      .map(a => a.id)
    , [acceptedApplications])

  const { unreadMap, statusMap, markAsRead } = useGetApplicationChatPreviews({ vacancyPublicId: vacancy.publicId, applicationIds })

  const handleGoProfile = (userName: string, userPublicId: string) => {
    const url = `/profile/${generateProfileSlug(userName, userPublicId)}`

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
    <div className="flex flex-col h-[70vh] lg:h-full min-h-0 border-t border-[#262626]/25 ">

      <ApplicationStatusTabs activeStatus={status} onStatusChange={(status) => {
        setStatus(status)
      }} />

      <div className="px-4 py-4 shrink-0">
        <SearchUsersBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto h-full px-4" onScroll={handleScroll} >

        {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
          <div className="flex flex-col gap-2 h-full">
            {applications.length ? (
              <>
                {applications.map(application => (

                  <div key={application.id}
                    className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 sm:gap-4 p-2 border border-[#262626]/25 rounded-lg hover:bg-[#262626]/5 transition-colors duration-200"
                  >
                    <div onClick={() => handleGoProfile(application.candidate.user.userName, application.candidate.user.publicId)}
                      className="flex items-center gap-2 min-w-0 cursor-pointer"
                    >
                      <Image
                        width={100}
                        height={100}
                        src={getProfilePhotoUrl(
                          application.candidate.user.profilePhoto,
                          application.candidate.user.role,
                        )}
                        alt='Foto de Perfil'
                        className='shrink-0 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full object-cover'
                        priority
                      />

                      <div className="flex flex-col min-w-0">
                        <p title={application.candidate.user.userName} className="truncate text-xs lg:text-sm font-medium text-[#262626]/75 leading-tight">
                          {application.candidate.user.userName}
                        </p>

                        <p title={application.candidate.name} className="truncate text-xs lg:text-sm text-[#262626]/75 leading-tight">
                          {application.candidate.name}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <ApplicationActions
                        vacancyPublicId={vacancy.publicId}
                        application={{
                          id: application.id,
                          status: application.status,
                          candidate: application.candidate,
                        }}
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
              <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-4">
                No hay usuarios postulados
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}