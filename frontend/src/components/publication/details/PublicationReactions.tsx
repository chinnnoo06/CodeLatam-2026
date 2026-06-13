import { FollowButton } from "@/components/profile/user/follow/FollowButton"
import { SearchUsersBar } from "@/components/ui/SearchUsersBar"
import { Spinner } from "@/components/ui/Spinner"
import { useGetPublicationReactions } from "@/hooks/publication/useGetPublicationReactions"
import { useContainerInfiniteScroll } from "@/hooks/ui/useContainerInfiniteScroll"
import { useRouter } from "@/lib/I18n/navigation"
import { Publication } from "@/schemas/publication/publication.schema"
import { useAuthStore } from "@/stores/authStore"
import { generateProfileSlug } from "@/utils/format"
import { getProfilePhotoUrl } from "@/utils/media"
import { CheckBadgeIcon } from "@heroicons/react/24/outline"
import Image from "next/image"
import { useState } from "react"

type PublicationReactionsProps = {
    publicId: Publication['publicId']
    isAuthor: Publication['isAuthor']
    publicationUser: Publication['user']
    hideLikes: Publication['hideLikes']
    onCloseModal?: () => void
}

export const PublicationReactions = ({ publicId, isAuthor, publicationUser, hideLikes, onCloseModal }: PublicationReactionsProps) => {
    const router = useRouter()
    const candidate = useAuthStore(store => store.candidate)
    const company = useAuthStore(store => store.company)
    const [searchTerm, setSearchTerm] = useState("")

    let currentUserId: number | null

    if (candidate) currentUserId = candidate.user.id

    if (company) currentUserId = company.user.id

    const { reactions, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetPublicationReactions({ publicId, searchTerm, hideLikes })
    const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: reactions.length, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm })

    const handleGoProfile = (userId: number, userPublicId: string, userName: string) => {
        const isOwnProfile = currentUserId === userId
        const url = isOwnProfile ? '/my-profile' : `/profile/${generateProfileSlug(userName, userPublicId)}`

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
        <div className="flex flex-col h-full">
            <div className="px-4 py-4 shrink-0">
                <SearchUsersBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>

            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 pb-4 min-h-0" onScroll={handleScroll} >

                {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
                    <>
                        {reactions.length ? (
                            <div className="flex flex-col gap-2">
                                {reactions.map(reaction => (
                                    <div className="flex justify-between items-center gap-4" key={reaction.id}>
                                        <div onClick={() => handleGoProfile(reaction.user.id, reaction.user.publicId, reaction.user.userName)}
                                            className="flex items-center gap-2 min-w-0 cursor-pointer"
                                        >
                                            <Image
                                                width={100}
                                                height={100}
                                                src={getProfilePhotoUrl(
                                                    reaction.user.profilePhoto,
                                                    reaction.user.role,
                                                )}
                                                alt='Foto de Perfil'
                                                className='shrink-0 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full object-cover'
                                                priority
                                            />

                                            <div className="flex flex-col min-w-0">
                                                <div className="flex items-center gap-1 min-w-0">
                                                    <p title={reaction.user.userName} className="truncate text-xs lg:text-sm font-medium text-[#262626]/75 leading-tight">
                                                        {reaction.user.userName}
                                                    </p>

                                                    {reaction.user.role === "company" && (
                                                        <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0" />
                                                    )}
                                                </div>
                                                <p title={reaction.user.name} className="truncate text-xs lg:text-sm text-[#262626]/75 leading-tight">
                                                    {reaction.user.name}
                                                </p>
                                            </div>

                                        </div>

                                        <div className="flex items-end">
                                            {isAuthor ? (
                                                <>
                                                    {currentUserId !== reaction.user.id && (
                                                        <FollowButton publicId={reaction.user.publicId} followStatus={reaction.user.followStatus}
                                                            fontSize="text-[10px] lg:text-xs" isUserList={true} userName={reaction.user.userName}
                                                            overModal={true} changeFollowing={true}
                                                        />
                                                    )}
                                                </>
                                            ) : (
                                                <>
                                                    {publicationUser.id === reaction.user.id ? (
                                                        <FollowButton publicId={reaction.user.publicId} followStatus={reaction.user.followStatus}
                                                            fontSize="text-[10px] lg:text-xs" isUserList={true} userName={reaction.user.userName}
                                                            overModal={true} changeFollowers={true}
                                                        />
                                                    ) : (
                                                        <>
                                                            {currentUserId !== reaction.user.id && (
                                                                <FollowButton publicId={reaction.user.publicId} followStatus={reaction.user.followStatus}
                                                                    fontSize="text-[10px] lg:text-xs" isUserList={true} userName={reaction.user.userName}
                                                                    overModal={true}
                                                                />
                                                            )}
                                                        </>
                                                    )}
                                                </>
                                            )}

                                        </div>
                                    </div>
                                ))}

                                {isFetchingNextPage && (
                                    <Spinner dotSize="w-2 h-2" />
                                )}
                            </div>
                        ) : (
                            <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-4">
                                No hay me gusta
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}