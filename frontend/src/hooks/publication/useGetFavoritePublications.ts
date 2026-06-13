import { PublicationInList } from "@/schemas/publication/publication.schema"
import { getProfileFavoritePublicationsService } from "@/services/client/publication.service"
import { useInfiniteQuery } from "@tanstack/react-query"

export const useGetFavoritePublications = () => {
  const query = useInfiniteQuery({
    queryKey: ['favoritePublications'],
    initialPageParam: null as number | null,
    queryFn: async ({ pageParam }) => {
      const data = await getProfileFavoritePublicationsService(pageParam)

      return data
    },
    getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000
  })

  const publications: PublicationInList[] = query.data?.pages.flatMap(page => page.publications) || []

  return {
    ...query,
    publications
  }
}