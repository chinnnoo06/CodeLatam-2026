import { Follower } from "@/schemas/social/follow/follow.schema"
import { getFollowersService } from "@/services/client/social/follow.service"
import { useProfileStatsStore } from "@/stores/profileStatsStore"
import { useInfiniteQuery } from "@tanstack/react-query"

type useGetFollowersParams = {
    publicId: string,
    searchTerm: string
}

export const useGetFollowers = ({ publicId, searchTerm }: useGetFollowersParams) => {
    const setIsFollowing = useProfileStatsStore(store => store.setIsFollowing)

    const query = useInfiniteQuery({
        queryKey: ['followers', publicId, searchTerm],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getFollowersService(publicId, pageParam, searchTerm)

            data.followers.forEach(f => {
                setIsFollowing(
                    f.follower.publicId,
                    f.follower.followStatus.isFollowing
                )
            })

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        retry: false,
        gcTime: 0
    })

    const myFollow: Follower | null = query.data?.pages[0]?.myFollow ?? null

    const allFollowers: Follower[] = query.data?.pages.flatMap(page => page.followers) || []

    const followers: Follower[] = myFollow ? [myFollow, ...allFollowers] : allFollowers

    return {
        ...query,
        followers,
    }
}
