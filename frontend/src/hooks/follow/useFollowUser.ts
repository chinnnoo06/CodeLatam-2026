import { useState } from "react"
import { toggleFollowUser } from "@/actions/follow/toggle-follow-user.action"
import { useQueryClient } from "@tanstack/react-query"
import { useFormStatus } from "../form/useFormStatus"
import { FollowStatus } from "@/schemas/follow/follow.schema"
import { useProfileStatsStore } from "@/stores/profileStatsStore"

type useFollowUserParams = {
    publicId: string
    isFollowingInitial: FollowStatus['isFollowing']
    changeFollowing?: boolean
    changeFollowers?: boolean
}

export const useFollowUser = ({ publicId, isFollowingInitial, changeFollowing, changeFollowers }: useFollowUserParams) => {
    const getIsFollowing = useProfileStatsStore(store => store.getIsFollowing)
    const setIsFollowing = useProfileStatsStore(store => store.setIsFollowing)
    const updateFollowers = useProfileStatsStore(store => store.updateFollowers)
    const updateFollowing = useProfileStatsStore(store => store.updateFollowing)

    const queryClient = useQueryClient()

    const [error, setError] = useState<string | null>(null)
    const { loading, startLoading, stopLoading } = useFormStatus()

    const isFollowing = getIsFollowing(publicId) ?? isFollowingInitial

    const handleClick = async () => {
        startLoading()

        const nextState = !isFollowing

        setIsFollowing(publicId, nextState)

        if (changeFollowers) updateFollowers(nextState)
        if (changeFollowing) updateFollowing(nextState)

        const res = await toggleFollowUser(publicId, nextState)

        if (changeFollowers) {
            await queryClient.resetQueries({
                queryKey: ['followers', publicId]
            })
        }

        if (changeFollowing) {
            await queryClient.resetQueries({
                queryKey: ['following', publicId]
            })
        }

        if (res.error) {
            setIsFollowing(publicId, !nextState)
            if (changeFollowers) updateFollowers(!nextState)
            if (changeFollowing) updateFollowing(!nextState)
            setError(res.error)
        }

        stopLoading()
    }

    return {
        isFollowing,
        loading,
        handleClick,
        error
    }
}
