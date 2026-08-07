import { useState } from "react"
import { toggleFollowUser } from "@/actions/social/follow/toggle-follow-user.action"
import { useQueryClient } from "@tanstack/react-query"
import { useFormStatus } from "../../form/useFormStatus"
import { useProfileStatsStore } from "@/stores/profileStatsStore"
import { FollowStatus } from "@/schemas/social/follow/follow.schema"

type useFollowUserParams = {
    publicId: string
    isFollowingInitial: FollowStatus['isFollowing']
    changeFollowing?: boolean
    changeFollowers?: boolean
}

export const useFollowUser = ({ publicId, isFollowingInitial, changeFollowing, changeFollowers }: useFollowUserParams) => {
    const setIsFollowing = useProfileStatsStore(store => store.setIsFollowing)
    const updateFollowers = useProfileStatsStore(store => store.updateFollowers)
    const updateFollowing = useProfileStatsStore(store => store.updateFollowing)
    const isFollowingFromStore = useProfileStatsStore(store => store.followingMap[publicId])

    const queryClient = useQueryClient()
    const [error, setError] = useState<string | null>(null)
    const { loading, startLoading, stopLoading } = useFormStatus()

    const isFollowing = isFollowingFromStore ?? isFollowingInitial

    const handleClick = async () => {
        if (loading) return

        startLoading()

        const nextState = !isFollowing

        setIsFollowing(publicId, nextState)

        if (changeFollowers) updateFollowers(nextState)
        if (changeFollowing) updateFollowing(nextState)

        const res = await toggleFollowUser(publicId, nextState)

        const invalidations: Promise<unknown>[] = [
            queryClient.invalidateQueries({ queryKey: ['searchHistory'] }),
            queryClient.resetQueries({ queryKey: ['searchUsers'] })
        ]

        if (changeFollowers) {
            invalidations.push(queryClient.resetQueries({ queryKey: ['followers', publicId] }))
        }

        if (changeFollowing) {
            invalidations.push(queryClient.resetQueries({ queryKey: ['following', publicId] }))
        }

        await Promise.all(invalidations)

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
