import { SuggestionsUserCard } from './SuggestionsUserCard'
import { useContainerInfiniteScroll } from '@/hooks/ui/useContainerInfiniteScroll'
import { useGetCandidatesSuggestions } from '@/hooks/social/suggestions/useGetCandidatesSuggestions'
import { Spinner } from '@/components/ui/Spinner'

export const AllCandidatesSuggestions = () => {
    const { suggestions, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetCandidatesSuggestions()
    const { scrollContainerRef, handleScroll } = useContainerInfiniteScroll({ itemsLength: suggestions.length, hasNextPage, isFetchingNextPage, fetchNextPage })

    return (
        <div className="flex flex-col h-full">
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto min-h-0" onScroll={handleScroll}>
                {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
                    <div className='flex flex-col p-5 '>
                        {suggestions.length ? (
                            <>
                                <div className=' grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5'>
                                    {suggestions.map(suggestedUser => (
                                        <SuggestionsUserCard key={suggestedUser.id} suggestedUser={suggestedUser} fullWidth={true} />
                                    ))}
                                </div>

                                {isFetchingNextPage && (
                                    <Spinner dotSize="w-1.5 h-1.5 lg:w-2 lg:h-2" />
                                )}
                            </>

                        ) : (
                            <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
                                No hay sugerencias
                            </div>
                        )}
                    </div>
                )}

            </div>
        </div>

    )
}
