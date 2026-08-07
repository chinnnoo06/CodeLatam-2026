import { Spinner } from "@/components/ui/Spinner"
import { getProfilePhotoUrl } from "@/utils/media"
import { CheckBadgeIcon } from "@heroicons/react/24/outline"
import Image from "next/image"
import { FollowButton } from "./FollowButton"
import { primaryButton } from "@/utils/styles/button"
import { Link } from "@/lib/I18n/navigation"
import { ModalTrigger } from "@/components/ui/ModalTrigger"
import { ConfirmationModal } from "@/components/ui/ConfirmationModal"
import { SearchUsersBar } from "@/components/ui/SearchUsersBar"
import { useProfileStatsStore } from "@/stores/profileStatsStore"
import { useGetFollowers } from "@/hooks/social/follow/useGetFollowers"
import { useFollowers } from "@/hooks/social/follow/useFollowers"
import { useGetCurrentUserId } from "@/hooks/common/useGetCurrentUserId"
import { useContainerInfiniteScroll } from "@/hooks/ui/useContainerInfiniteScroll"
import { useSearch } from "@/hooks/ui/useSearch.ts"

type FollowersProps = {
    publicId: string,
    isOwner?: boolean
}

export const Followers = ({ publicId, isOwner = false }: FollowersProps) => {
    const currentUserId = useGetCurrentUserId()

    const followingMap = useProfileStatsStore(store => store.followingMap)

    const { searchTerm, setSearchTerm, debouncedSearch } = useSearch()

    const { followers, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetFollowers({ publicId, searchTerm: debouncedSearch })
    const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: followers.length, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm: debouncedSearch })
    const { followFromList, removeFollowFromList } = useFollowers({ publicId, searchTerm })

    return (
        <div className="flex flex-col h-full">
            <div className="px-5 py-5 shrink-0">
                <SearchUsersBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>

            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-5 pb-5 min-h-0" onScroll={handleScroll}>
                {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
                    <div className="flex flex-col gap-5 h-full">

                        {followers.length ? (
                            <>
                                {followers.map(follow => {
                                    const isFollowing = followingMap[follow.follower.publicId]

                                    return (
                                        <div className="flex justify-between items-center gap-5" key={follow.id}>
                                            <Link href={`/${currentUserId === follow.followerId ? 'my-profile' : `profile/${follow.follower.userName}--${follow.follower.publicId}`}`} className="flex items-center gap-2 min-w-0">
                                                <Image
                                                    width={100}
                                                    height={100}
                                                    src={getProfilePhotoUrl(
                                                        follow.follower.profilePhoto,
                                                        follow.follower.role,
                                                    )}
                                                    alt='Foto de Perfil'
                                                    className='shrink-0 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full object-cover'
                                                    priority
                                                />

                                                <div className="flex flex-col min-w-0">
                                                    <div className="flex items-center gap-1 min-w-0">
                                                        <p title={follow.follower.userName} className="truncate text-xs lg:text-sm font-medium text-[#262626]/75 leading-tight">
                                                            {follow.follower.userName}
                                                        </p>

                                                        {follow.follower.role === "company" && (
                                                            <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0" />
                                                        )}

                                                        {isOwner && !isFollowing && (
                                                            <>
                                                                <span className="text-[#262626]/75 text-[10px] lg:text-xs">-</span>

                                                                <button
                                                                    disabled={followFromList.loading}
                                                                    className="shrink-0 text-[10px] lg:text-xs font-medium text-[#F2A922]  hover:font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                                                    onClick={(e) => {
                                                                        e.preventDefault()
                                                                        e.stopPropagation()
                                                                        followFromList.toggleFollowFromList(follow.follower.publicId, isFollowing)
                                                                    }}
                                                                >
                                                                    Seguir
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                    <p title={follow.follower.name} className="truncate text-xs lg:text-sm text-[#262626]/75 leading-tight">
                                                        {follow.follower.name}
                                                    </p>
                                                </div>

                                            </Link>

                                            <div className="flex items-end">
                                                {isOwner ? (
                                                    <ModalTrigger
                                                        renderTrigger={(onOpen) => (
                                                            <button onClick={onOpen} disabled={removeFollowFromList.loading}
                                                                className={`${primaryButton} flex-1 sm:w-40 justify-center text-[10px] lg:text-xs disabled:opacity-50 disabled:cursor-not-allowed`}
                                                            >
                                                                Eliminar
                                                            </button>
                                                        )}
                                                    >
                                                        {(onClose) => (
                                                            <ConfirmationModal
                                                                title="Confirmar Acción"
                                                                description={`¿Quieres eliminar de tus seguidores a @${follow.follower.userName}?`}
                                                                onClose={onClose}
                                                                onConfirm={() => {
                                                                    removeFollowFromList.removeFollowerFromList(follow.follower.publicId, follow.id)
                                                                    onClose()
                                                                }}
                                                                overModal={true}
                                                            />
                                                        )}
                                                    </ModalTrigger>
                                                ) : (
                                                    <>
                                                        {currentUserId !== follow.followerId && (
                                                            <FollowButton publicId={follow.follower.publicId}
                                                                followStatus={follow.follower.followStatus}
                                                                fontSize="text-[10px] lg:text-xs" isUserList={true} userName={follow.follower.userName} overModal={true} />
                                                        )}
                                                    </>
                                                )}
                                            </div>

                                        </div>
                                    )
                                })}
                                {isFetchingNextPage && (
                                    <Spinner dotSize="w-1.5 h-1.5 lg:w-2 lg:h-2" />
                                )}
                            </>
                        ) : (
                            <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
                                No hay seguidores
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
