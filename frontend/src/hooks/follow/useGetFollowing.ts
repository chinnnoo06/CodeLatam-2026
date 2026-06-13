import { Followed } from "@/schemas/follow/follow.schema"
import { getFollowingService } from "@/services/client/follow.service"
import { useInfiniteQuery } from "@tanstack/react-query"

type useGetFollowingParams = {
    publicId: string,
    searchTerm: string
}

export const useGetFollowing = ({ publicId, searchTerm }: useGetFollowingParams) => {
    const query = useInfiniteQuery({
        queryKey: ['following', publicId, searchTerm],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getFollowingService(publicId, pageParam, searchTerm)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        retry: false,
        gcTime: 0
    })

    const myFollow: Followed | null = query.data?.pages[0]?.myFollow ?? null

    const allFollowed: Followed[] = query.data?.pages.flatMap(page => page.following) || []

    const followed: Followed[] = myFollow ? [myFollow, ...allFollowed] : allFollowed

    return {
        ...query,
        followed,
    }
}