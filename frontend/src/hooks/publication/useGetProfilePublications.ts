import { PublicationInList } from "@/schemas/publication/publication.schema"
import { getProfilePublicationsService } from "@/services/client/publication.service"
import { useInfiniteQuery } from "@tanstack/react-query"

export const useGetProfilePublications = ({ publicId }: { publicId: string }) => {
    const query = useInfiniteQuery({
        queryKey: ['profilePublications', publicId],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getProfilePublicationsService(publicId, pageParam)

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