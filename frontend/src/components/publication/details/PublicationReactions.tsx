import { FollowButton } from "@/components/profile/user/follow/FollowButton"
import { SearchUsersBar } from "@/components/ui/SearchUsersBar"
import { Spinner } from "@/components/ui/Spinner"
import { UserInfo } from "@/components/ui/UserInfo"
import { useGetCurrentUserId } from "@/hooks/common/useGetCurrentUserId"
import { useGetPublicationReactions } from "@/hooks/publication/useGetPublicationReactions"
import { useContainerInfiniteScroll } from "@/hooks/ui/useContainerInfiniteScroll"
import { useSearch } from "@/hooks/ui/useSearch.ts"
import { Publication } from "@/schemas/publication/publication.schema"

type PublicationReactionsProps = {
    publicId: Publication['publicId']
    isAuthor: Publication['isAuthor']
    publicationUser: Publication['user']
    hideLikes: Publication['hideLikes']
    onCloseModal?: () => void
}

export const PublicationReactions = ({ publicId, isAuthor, publicationUser, hideLikes, onCloseModal }: PublicationReactionsProps) => {
    const currentUserId = useGetCurrentUserId()
    const { searchTerm, setSearchTerm, debouncedSearch } = useSearch()

    const { reactions, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetPublicationReactions({ publicId, searchTerm: debouncedSearch, hideLikes })
    const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: reactions.length, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm: debouncedSearch })

    return (
        <div className="flex flex-col h-full">
            <div className="px-5 py-5 shrink-0">
                <SearchUsersBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>

            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-5 pb-5 min-h-0" onScroll={handleScroll} >

                {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
                    <>
                        {reactions.length ? (
                            <div className="flex flex-col gap-2">
                                {reactions.map(reaction => (
                                    <div className="flex justify-between items-center gap-5" key={reaction.id}>
                                        <UserInfo user={reaction.user} isOwner={currentUserId === reaction.user.id} onCloseModal={onCloseModal} />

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
                                    <Spinner dotSize="w-1.5 h-1.5 lg:w-2 lg:h-2" />
                                )}
                            </div>
                        ) : (
                            <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
                                No hay me gusta
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}