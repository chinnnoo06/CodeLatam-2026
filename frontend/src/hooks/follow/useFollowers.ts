import { InfiniteData, useQueryClient } from "@tanstack/react-query"
import { removeFollower } from "@/actions/follow/remove-follower.action"
import { toggleFollowUser } from "@/actions/follow/toggle-follow-user.action"
import { useState } from "react"
import { useFormStatus } from "../form/useFormStatus"
import { Follower } from "@/schemas/follow/follow.schema"
import { useProfileStatsStore } from "@/stores/profileStatsStore"
import { FollowersResponse } from "@/schemas/follow/follow.response.schema"

type useFollowersParams = {
    publicId: string,
    searchTerm: string,
}

export const useFollowers = ({ publicId, searchTerm }: useFollowersParams) => {
    const setIsFollowing = useProfileStatsStore(store => store.setIsFollowing)
    const getIsFollowing = useProfileStatsStore(store => store.getIsFollowing)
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

    const toggleFollowFromList = async (publicIdToUpdate: string) => {
        setErrorFollow(null)
        folloLoadingState.startLoading()

        const nextState = !getIsFollowing(publicIdToUpdate)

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