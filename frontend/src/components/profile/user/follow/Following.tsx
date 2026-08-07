import { Spinner } from "@/components/ui/Spinner"
import { FollowButton } from "./FollowButton"
import { SearchUsersBar } from "@/components/ui/SearchUsersBar"
import { useGetFollowing } from "@/hooks/social/follow/useGetFollowing"
import { useGetCurrentUserId } from "@/hooks/common/useGetCurrentUserId"
import { useContainerInfiniteScroll } from "@/hooks/ui/useContainerInfiniteScroll"
import { UserInfo } from "@/components/ui/UserInfo"
import { useSearch } from "@/hooks/ui/useSearch.ts"

type FollowingProps = {
    publicId: string,
    isOwner?: boolean
}

export const Following = ({ publicId, isOwner = false }: FollowingProps) => {
    const currentUserId = useGetCurrentUserId()

    const { searchTerm, setSearchTerm, debouncedSearch } = useSearch()

    const { followed, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetFollowing({ publicId, searchTerm: debouncedSearch })
    const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: followed.length, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm: debouncedSearch })

    return (
        <div className="flex flex-col h-full">
            <div className="px-5 py-5 shrink-0">
                <SearchUsersBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>

            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-5 pb-5 min-h-0" onScroll={handleScroll}>

                {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
                    <div className="flex flex-col gap-5 h-full">
                        {followed.length ? (
                            <>
                                {followed.map(follow => (
                                    <div className="flex justify-between items-center gap-5" key={follow.id}>
                                        <UserInfo user={follow.followed} isOwner={currentUserId === follow.followedId} />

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
                                    <Spinner dotSize="w-1.5 h-1.5 lg:w-2 lg:h-2" />
                                )}
                            </>
                        ) : (
                            <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
                                No hay seguimientos
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}