"use client"

import { StateSuggestionsResponse, UniversitySuggestionsResponse } from "@/schemas/social/suggestions/suggestions.response.schema"
import { SuggestionCarousel } from "./SuggestionCarousel"
import { SuggestionsUserCard } from "./SuggestionsUserCard"

type SuggestionCarouselsProps = {
    showUniversityCarousel: boolean
    suggestionsByUniversity: UniversitySuggestionsResponse | null
    suggestionsByState: StateSuggestionsResponse
}

export const SuggestionByEntity = ({ showUniversityCarousel, suggestionsByUniversity, suggestionsByState }: SuggestionCarouselsProps) => {
    return (
        <div className='flex flex-col gap-5'>

            {showUniversityCarousel && suggestionsByUniversity && (
                <SuggestionCarousel title={`Conoce usuarios en ${suggestionsByUniversity.university?.name}`}>
                    {suggestionsByUniversity.candidatesUsers.length ? (
                        <>
                            {suggestionsByUniversity.candidatesUsers.map(suggestedUser => (
                                <SuggestionsUserCard key={suggestedUser.id} suggestedUser={suggestedUser} />
                            ))}
                        </>

                    ) : (
                        <div className="min-h-[30vh] w-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
                            No hay sugerencias
                        </div>
                    )}
                </SuggestionCarousel>
            )}

            <SuggestionCarousel title={`Conoce usuarios cerca de ${suggestionsByState.state.name}, México`}>
                {suggestionsByState.candidatesUsers.length ? (
                    <>
                        {suggestionsByState.candidatesUsers.map(suggestedUser => (
                            <SuggestionsUserCard key={suggestedUser.id} suggestedUser={suggestedUser} />
                        ))}
                    </>

                ) : (
                    <div className="min-h-[30vh] w-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
                        No hay sugerencias
                    </div>
                )}

            </SuggestionCarousel>
        </div>
    )
}