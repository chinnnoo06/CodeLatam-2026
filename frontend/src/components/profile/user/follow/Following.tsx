import { Spinner } from "@/components/ui/Spinner"
import { getProfilePhotoUrl } from "@/utils/media"
import { CheckBadgeIcon } from "@heroicons/react/24/outline"
import Image from "next/image"
import { FollowButton } from "./FollowButton"
import { useState } from "react"
import Link from "next/link"
import { SearchUsersBar } from "@/components/ui/SearchUsersBar"
import { useGetFollowing } from "@/hooks/follow/useGetFollowing"
import { useGetCurrentUserId } from "@/hooks/common/useGetCurrentUserId"
import { useContainerInfiniteScroll } from "@/hooks/ui/useContainerInfiniteScroll"

type FollowingProps = {
    publicId: string,
    isOwner?: boolean
}

export const Following = ({ publicId, isOwner = false }: FollowingProps) => {
    const [searchTerm, setSearchTerm] = useState("")
    const currentUserId = useGetCurrentUserId()

    const { followed, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetFollowing({ publicId, searchTerm })
    const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: followed.length, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm })

    return (
        <div className="flex flex-col h-full">
            <div className="px-4 py-4 shrink-0">
                <SearchUsersBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>

            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 pb-4 min-h-0" onScroll={handleScroll}>

                {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
                    <div className="flex flex-col gap-2 h-full">
                        {followed.length ? (
                            <>
                                {followed.map(follow => (
                                    <div className="flex justify-between items-center gap-4" key={follow.id}>
                                        <Link href={`/${currentUserId === follow.followedId ? 'my-profile' : `profile/${follow.followed.userName}--${follow.followed.publicId}`}`} className="flex items-center gap-2 min-w-0">
                                            <Image
                                                width={100}
                                                height={100}
                                                src={getProfilePhotoUrl(
                                                    follow.followed.profilePhoto,
                                                    follow.followed.role,
                                                )}
                                                alt='Foto de Perfil'
                                                className='shrink-0 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11  rounded-full object-cover'
                                                priority
                                            />

                                            <div className="flex flex-col min-w-0">
                                                <div className="flex items-center gap-1 min-w-0">
                                                    <p title={follow.followed.userName} className="truncate text-xs lg:text-sm font-medium text-[#262626]/75 leading-tight">
                                                        {follow.followed.userName}
                                                    </p>

                                                    {follow.followed.role === "company" && (
                                                        <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0" />
                                                    )}
                                                </div>
                                                <p title={follow.followed.name} className="truncate  text-xs lg:text-sm text-[#262626]/75 leading-tight">
                                                    {follow.followed.name}
                                                </p>
                                            </div>

                                        </Link>

                                        <div className="flex items-end">
                                            {isOwner ? (
                                                <FollowButton publicId={follow.followed.publicId} followStatus={follow.followed.followStatus}
                                                    changeFollowing={true} fontSize="text-[10px] lg:text-xs" isUserList={true}
                                                    userName={follow.followed.userName} overModal={true}
                                                />
                                            ) : (
                                                <>
                                                    {currentUserId !== follow.followedId && (
                                                        <FollowButton publicId={follow.followed.publicId} followStatus={follow.followed.followStatus}
                                                            fontSize="text-[10px] lg:text-xs" isUserList={true} userName={follow.followed.userName}
                                                            overModal={true}
                                                        />
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                {isFetchingNextPage && (
                                    <Spinner dotSize="w-2 h-2" />
                                )}
                            </>
                        ) : (
                            <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-4">
                                No hay seguimientos
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}