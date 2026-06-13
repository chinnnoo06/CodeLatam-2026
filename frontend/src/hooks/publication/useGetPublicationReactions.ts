import { Publication, PublicationReaction } from "@/schemas/publication/publication.schema"
import { getPublicationReactionsService } from "@/services/client/publication.service"
import { useInfiniteQuery } from "@tanstack/react-query"

type useGetPublicationReactionsParams = {
    publicId: string,
    searchTerm: string,
    hideLikes: Publication['hideLikes']
}

export const useGetPublicationReactions = ({ publicId, searchTerm, hideLikes }: useGetPublicationReactionsParams) => {
    const query = useInfiniteQuery({
        queryKey: ['publicationReactions', publicId, searchTerm],
        enabled: !hideLikes,
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getPublicationReactionsService(publicId, pageParam, searchTerm)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 2.5 * 60 * 1000,
        gcTime: 5 * 60 * 1000
    })

    const myReaction: PublicationReaction | null = query.data?.pages[0]?.myReaction ?? null

    const allReactions: PublicationReaction[] = query.data?.pages.flatMap(page => page.reactions) || []

    const reactions: PublicationReaction[] = myReaction ? [myReaction, ...allReactions] : allReactions

    return {
        ...query,
        reactions
    }
}