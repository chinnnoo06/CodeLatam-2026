"use client"

import { useGetPublicationsFeed } from "@/hooks/publication/useGetPublicationsFeed"
import { TopUserSuggestion } from "@/schemas/social/suggestions/suggestions.schema"
import { Spinner } from "../ui/Spinner"
import { FeedPublicationCard } from "../publication/FeedPublicationCard"
import { SuggestionCarousel } from "../suggestions/SuggestionCarousel"
import { SuggestionsUserCard } from "../suggestions/SuggestionsUserCard"
import { Fragment } from "react/jsx-runtime"
import { useWindowInfiniteScroll } from "@/hooks/ui/useWindowInfiniteScroll"
import { useRestoreScroll } from "@/hooks/ui/useRestoreFeedScroll"

export const HomePublicationsFeed = ({ topUsersSuggestions }: { topUsersSuggestions: TopUserSuggestion[] }) => {
    const { publications, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetPublicationsFeed()
    useWindowInfiniteScroll({ fetchNextPage, hasNextPage, isFetchingNextPage, itemsLength: publications.length })
    useRestoreScroll('publicationsFeed', publications.length)

    return (
        <div className="h-full w-full">
            {isLoading ? (
                <div className='flex flex-col justify-center w-full h-full min-h-[30vh]'>
                    <Spinner />
                </div>
            ) : (
                <>
                    {publications.length === 0 ? (
                        <div className="text-center py-20 text-[#262626]/75 text-sm lg:text-base">
                            No hay publicaciones todavía
                        </div>
                    ) : (
                        <div className="flex flex-col gap-5">
                            {publications.map((publication, index) => (
                                <Fragment key={publication.id}>
                                    <FeedPublicationCard publication={publication} />

                                    {topUsersSuggestions.length > 0 &&
                                        (index + 1) % 5 === 0 && (
                                            <div className="lg:hidden px-5 w-full">
                                                <SuggestionCarousel title="Usuarios que te pueden interesar">
                                                    {topUsersSuggestions.map(suggestedUser => (
                                                        <SuggestionsUserCard key={suggestedUser.id} suggestedUser={suggestedUser} />
                                                    ))}
                                                </SuggestionCarousel>
                                            </div>
                                        )}
                                </Fragment>
                            ))}

                            {isFetchingNextPage && (
                                <div className='flex items-center justify-center h-[10vh]'>
                                    <Spinner dotSize="w-2 h-2 lg:w-2.5 lg:h-2.5" />
                                </div>
                            )}
                        </div>
                    )}

                </>
            )}
        </div>
    )
}
