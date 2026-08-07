import { useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { Publication } from "@/schemas/publication/publication.schema"
import { getublicationsFeedService } from "@/services/client/publication.service"

type FeedCursor = { id: number; bucket: number } | null
type FeedPageParam = { followingCursor: FeedCursor; notFollowingCursor: FeedCursor }

export const useGetPublicationsFeed = () => {
    const query = useInfiniteQuery({
        queryKey: ['publicationsFeed'],
        initialPageParam: { followingCursor: null, notFollowingCursor: null } as FeedPageParam,
        queryFn: async ({ pageParam }) => {
            const data = await getublicationsFeedService(
                pageParam.followingCursor?.id ?? null,
                pageParam.followingCursor?.bucket ?? null,
                pageParam.notFollowingCursor?.id ?? null,
                pageParam.notFollowingCursor?.bucket ?? null
            )
            return data
        },
        getNextPageParam: (lastPage) => {
            // si ambos tramos se agotaron, no hay siguiente página
            if (!lastPage.following.hasMore && !lastPage.notFollowing.hasMore) return undefined

            return {
                followingCursor: lastPage.following.hasMore ? lastPage.following.nextCursor : null,
                notFollowingCursor: lastPage.notFollowing.hasMore ? lastPage.notFollowing.nextCursor : null
            }
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    const publications: Publication[] = useMemo(() => {
        const merged: Publication[] = []
        const seen = new Set<number>()

        query.data?.pages.forEach(page => {
            const following = page.following.publications
            const notFollowing = page.notFollowing.publications
            let i = 0, j = 0

            while (i < following.length || j < notFollowing.length) {
                if (i < following.length) {
                    const pub = following[i++]
                    if (pub && !seen.has(pub.id)) {
                        seen.add(pub.id)
                        merged.push(pub)
                    }
                }
                if (j < notFollowing.length) {
                    const pub = notFollowing[j++]
                    if (pub && !seen.has(pub.id)) {
                        seen.add(pub.id)
                        merged.push(pub)
                    }
                }
            }
        })

        return merged
    }, [query.data?.pages])

    return {
        ...query,
        publications
    }
}