import { PublicationParentCommentsResponse } from "@/schemas/publication/comments/comment.response.schema"
import { PublicationParentComment } from "@/schemas/publication/comments/comment.schema"
import { getPublicationParentCommentsService } from "@/services/client/publication.service"
import { useInfiniteQuery } from "@tanstack/react-query"
import { useMemo } from "react"

type useGetParentCommentsParams = {
    publicationPublicId: string,
    enabled: boolean
}

export const useGetParentComments = ({ publicationPublicId, enabled }: useGetParentCommentsParams) => {
    const query = useInfiniteQuery({
        queryKey: ['publicationParentComments', publicationPublicId],
        enabled,
        initialPageParam: null as PublicationParentCommentsResponse['nextCursor'],
        queryFn: async ({ pageParam }) => {
            const data = await getPublicationParentCommentsService(publicationPublicId, pageParam)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 2.5 * 60 * 1000,
        gcTime: 5 * 60 * 1000
    })

    const parentComments = useMemo<PublicationParentComment[]>(() => {
        const myComments = query.data?.pages[0]?.myComments || []

        const seen = new Set<number>(myComments.map(c => c.id))

        const comments = (query.data?.pages.flatMap(page => page.comments) || [])
            .filter(c => !seen.has(c.id) && seen.add(c.id))

        return [...myComments, ...comments]
    }, [query.data?.pages])

    return {
        ...query,
        parentComments,
    }
}