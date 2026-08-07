import { ResultUser } from '@/schemas/social/userSearch/userSearch.schema'
import { getSearchedUsersService } from '@/services/client/social/userSearch.service'
import { useInfiniteQuery } from '@tanstack/react-query'

export const useGetSearchedUsers = ({ searchTerm }: { searchTerm: string }) => {
    const trimmed = searchTerm.trim()

    const query = useInfiniteQuery({
        queryKey: ['searchUsers', searchTerm],
        enabled: trimmed !== "",    
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getSearchedUsersService(pageParam, searchTerm)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    const users: ResultUser[] = query.data?.pages.flatMap(page => page.users) || []

    return {
        ...query,
        users,
    }
}
