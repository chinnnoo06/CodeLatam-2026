import { HomePublicationsFeed } from "@/components/home/HomePublicationsFeed"
import { SuggestionsSidebar } from "@/components/suggestions/SuggestionsSidebar"
import { getTopUsersSuggestionsService } from "@/services/server/social/suggestions.service"
import { verifySession } from "@/services/server/auth/dal"

export default async function HomePage() {
  const [topUsersSuggestions, session] = await Promise.all([
    getTopUsersSuggestionsService(),
    verifySession(),
  ])

  return (
    <div className="my-5 md:px-5 flex gap-5">
        <div className="w-full">
        <HomePublicationsFeed topUsersSuggestions={topUsersSuggestions} />
      </div>
      
      <SuggestionsSidebar suggestions={topUsersSuggestions} />

    
    </div>
  )
}
