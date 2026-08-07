import { TopUserSuggestion } from '@/schemas/social/suggestions/suggestions.schema'
import { SuggestionListItem } from './SuggestionListItem'
import { surface } from '@/utils/styles/surface'

export const SuggestionsSidebar = ({ suggestions }: { suggestions: TopUserSuggestion[] }) => {
    if (suggestions.length === 0) return null

    return (
        <aside className="hidden lg:block w-80 lg:w-88 shrink-0">
            <div className="sticky top-25 ">
                <div className={`flex flex-col ${surface}`}>
                    <div className="flex items-center gap-2 px-5 py-3.5 border-b border-[#262626]/25">
                        <p className="text-[#262626] text-sm lg:text-base font-medium leading-tight">
                            Usuarios que te pueden interesar
                        </p>
                    </div>

                    <div className="flex flex-col  divide-y divide-[#262626]/10 h-[60vh] overflow-y-auto">
                        {suggestions.map(suggestedUser => (
                            <SuggestionListItem key={suggestedUser.id} suggestedUser={suggestedUser} />
                        ))}
                    </div>
                </div>
            </div>
        </aside>

    )
}
