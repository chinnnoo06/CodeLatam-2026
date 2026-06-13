import { PublicationReplyComment } from "@/schemas/publication/comments/comment.schema"
import { getPublicationReplyCommentsService } from "@/services/client/publication.service"
import { useInfiniteQuery } from "@tanstack/react-query"
import { useMemo } from "react"

type useGetReplyCommentsParams = {
    publicationPublicId: string,
    parentId: number,
    enabled: boolean
}

export const useGetReplyComments = ({ publicationPublicId, parentId, enabled }: useGetReplyCommentsParams) => {
    const query = useInfiniteQuery({
        queryKey: ['publicationReplyComments', publicationPublicId, parentId],
        enabled,
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getPublicationReplyCommentsService(publicationPublicId, parentId, pageParam)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 2.5 * 60 * 1000,
        gcTime: 5 * 60 * 1000
    })

    const replyComments = useMemo<PublicationReplyComment[]>(() => {
        return query.data?.pages.flatMap(page => page.comments) || []
    }, [query.data?.pages])

    return {
        ...query,
        replyComments
    }
}