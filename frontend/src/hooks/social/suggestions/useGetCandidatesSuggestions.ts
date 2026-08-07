import { SuggestedCandidate } from '@/schemas/social/suggestions/suggestions.schema'
import { getCandidatesSuggestionsService } from '@/services/client/social/suggestions.service'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

export const useGetCandidatesSuggestions = () => {
    const query = useInfiniteQuery({
        queryKey: ['candidatesSuggestions'],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getCandidatesSuggestionsService(pageParam)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    const suggestions: SuggestedCandidate[] = useMemo(() => {
        const seen = new Set<number>()

        return (query.data?.pages.flatMap(page => page.candidatesUsers) ?? [])
            .filter(user => {
                if (seen.has(user.id)) return false
                seen.add(user.id)
                return true
            })
    }, [query.data?.pages])

    const firstPageSuggestions: SuggestedCandidate[] = query.data?.pages[0]?.candidatesUsers || []

    return {
        ...query,
        suggestions,
        firstPageSuggestions
    }
}

