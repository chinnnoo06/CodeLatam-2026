import { useGetSearchedUsers } from '@/hooks/social/userSearch/useGetSearchedUsers'
import { useContainerInfiniteScroll } from '@/hooks/ui/useContainerInfiniteScroll'
import { Spinner } from '../ui/Spinner'
import { ResultUserCard } from './ResultUserCard'

type UserSearchResultsListProps = {
    debouncedSearch: string,
    onClose: () => void
}

export const UserSearchResultsList = ({ debouncedSearch, onClose }: UserSearchResultsListProps) => {
    const { users, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetSearchedUsers({ searchTerm: debouncedSearch })
    const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: users.length, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm: debouncedSearch })

    return (
        <>
            <p className="text-sm lg:text-base text-white mb-5 px-2">
                Resultados de la búsqueda
            </p>

            {isLoading ? (
                <div className='flex items-center justify-center min-h-[30vh]'>
                    <Spinner dark={true} />
                </div>
            ) : (
                <>
                    {users.length ? (
                        <div className="flex flex-col gap-2 h-[80vh] overflow-y-auto" ref={scrollContainerRef} onScroll={handleScroll}>
                            {users.map(user => (
                                <ResultUserCard key={user.id} resultUser={user} onClose={onClose} />
                            ))}

                            {isFetchingNextPage && (
                                <div className='pt-2'>
                                    <Spinner dotSize="w-1.5 h-1.5 lg:w-2 lg:h-2" dark={true} />
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-full flex justify-center items-center text-white/75 text-xs lg:text-sm">
                            No hay resultados de la busqueda
                        </div>
                    )}
                </>
            )}
        </>
    )
}
