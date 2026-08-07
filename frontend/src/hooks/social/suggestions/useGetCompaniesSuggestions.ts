import { SuggestedCompany } from '@/schemas/social/suggestions/suggestions.schema'
import { getCompaniesSuggestionsService } from '@/services/client/social/suggestions.service'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

export const useGetCompaniesSuggestions = () => {
    const query = useInfiniteQuery({
        queryKey: ['companiesSuggestions'],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getCompaniesSuggestionsService(pageParam)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    const suggestions: SuggestedCompany[] = useMemo(() => {
        const seen = new Set<number>()

        return (query.data?.pages.flatMap(page => page.companiesUsers) ?? [])
            .filter(user => {
                if (seen.has(user.id)) return false
                seen.add(user.id)
                return true
            })
    }, [query.data?.pages])

    const firstPageSuggestions: SuggestedCompany[] = query.data?.pages[0]?.companiesUsers || []

    return {
        ...query,
        suggestions,
        firstPageSuggestions
    }
}
