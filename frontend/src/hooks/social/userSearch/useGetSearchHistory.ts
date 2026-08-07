import { getSearchHistoryService } from '@/services/client/social/userSearch.service'
import { useQuery } from '@tanstack/react-query'

export const useGetSearchHistory = () => {

  const query = useQuery({
    queryKey: ['searchHistory'],
    queryFn: async () => {
      const data = await getSearchHistoryService()
      return data
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000
  })

  return {
    ...query,
    searchHistory: query.data ?? [],
  }
}
