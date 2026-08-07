import { CandidatesSuggestions } from "@/components/suggestions/CandidatesSuggestions"
import { CompaniesSuggestions } from "@/components/suggestions/CompaniesSuggestions"
import { SuggestionByEntity } from "@/components/suggestions/SuggestionByEntity"
import { verifySession } from "@/services/server/auth/dal"
import { getStateSuggestionsService, getUniversitySuggestionsService } from "@/services/server/social/suggestions.service"
import { surface } from "@/utils/styles/surface"
import { redirect } from "next/navigation"

export default async function SuggestionsPage() {
    const session = await verifySession()

    if (session.role === "admin") redirect("/admin")

    const showUniversityCarousel = session.role === "candidate" && session.profile.universityId !== 54 &&
        session.profile.universityId !== 55

    const suggestionsByUniversity = showUniversityCarousel ? await getUniversitySuggestionsService() : null

    const suggestionsByState = session.role === "candidate" ? await getStateSuggestionsService() : null

    return (
        <div className="flex flex-col my-5 px-5">
            <div className={`flex flex-col gap-2 mb-5 p-5 ${surface}`}>
                <h2 className="text-[#262626] font-bold leading-tight text-xl lg:text-2xl relative inline-block">
                    Descubre la Comunidad
                </h2>
                <p className="text-sm lg:text-base text-[#262626]/75">
                    Conoce candidatos, empresas y oportunidades de tu red.
                </p>
            </div>

            <div className="flex flex-col gap-5">
                {(session.role === "candidate" && suggestionsByState !== null) && (
                    <SuggestionByEntity
                        showUniversityCarousel={showUniversityCarousel}
                        suggestionsByUniversity={suggestionsByUniversity}
                        suggestionsByState={suggestionsByState}
                    />
                )}

                <CandidatesSuggestions />

                <CompaniesSuggestions />
            </div>

        </div>

    )
}
