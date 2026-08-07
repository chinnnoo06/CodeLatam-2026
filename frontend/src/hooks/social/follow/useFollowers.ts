import { InfiniteData, useQueryClient } from "@tanstack/react-query"
import { removeFollower } from "@/actions/social/follow/remove-follower.action"
import { toggleFollowUser } from "@/actions/social/follow/toggle-follow-user.action"
import { useState } from "react"
import { useFormStatus } from "../../form/useFormStatus"
import { useProfileStatsStore } from "@/stores/profileStatsStore"
import { Follower } from "@/schemas/social/follow/follow.schema"
import { FollowersResponse } from "@/schemas/social/follow/follow.response.schema"

type useFollowersParams = {
    publicId: string,
    searchTerm: string,
}

export const useFollowers = ({ publicId, searchTerm }: useFollowersParams) => {
    const setIsFollowing = useProfileStatsStore(store => store.setIsFollowing)
    const updateFollowers = useProfileStatsStore(store => store.updateFollowers)
    const updateFollowing = useProfileStatsStore(store => store.updateFollowing)

    const folloLoadingState = useFormStatus()
    const removeFolloLoadingState = useFormStatus()

    const [errorFollow, setErrorFollow] = useState<string | null>(null)
    const [errorRemoveFollow, setErrorRemoveFollow] = useState<string | null>(null)

    const queryClient = useQueryClient()

    const updateCache = (updater: (followers: Follower[]) => Follower[]) => {
        queryClient.setQueryData<InfiniteData<FollowersResponse>>(
            ['followers', publicId, searchTerm],
            oldData => {
                if (!oldData) return oldData

                return {
                    ...oldData,
                    pages: oldData.pages.map(page => ({
                        ...page,
                        followers: updater(page.followers)
                    }))
                }
            }
        )
    }

    const toggleFollowFromList = async (publicIdToUpdate: string, isFollowing: boolean | undefined) => {
        if (folloLoadingState.loading) return

        setErrorFollow(null)
        folloLoadingState.startLoading()

        const nextState = !isFollowing

        setIsFollowing(publicIdToUpdate, nextState)
        updateFollowing(nextState)

        const res = await toggleFollowUser(publicIdToUpdate, nextState)

        if (res?.error) {
            setIsFollowing(publicIdToUpdate, !nextState)
            updateFollowing(!nextState)
            setErrorFollow(res.error)
        }

        folloLoadingState.stopLoading()
    }

    const removeFollowerFromList = async (publicIdToUpdate: string, followId: number) => {
        if (removeFolloLoadingState.loading) return

        setErrorRemoveFollow(null)
        removeFolloLoadingState.startLoading()

        updateCache((list) => list.filter(f => f.id !== followId))

        updateFollowers(false)

        const res = await removeFollower(publicIdToUpdate)

        if (res.error) {
            await queryClient.resetQueries({
                queryKey: ['followers', publicId]
            })

            updateFollowers(true)

            setErrorRemoveFollow(res.error)
        }

        removeFolloLoadingState.stopLoading()
    }

    return {
        followFromList: {
            toggleFollowFromList,
            loading: folloLoadingState.loading,
            error: errorFollow
        },
        removeFollowFromList: {
            removeFollowerFromList,
            loading: removeFolloLoadingState.loading,
            error: errorRemoveFollow
        }
    }
}