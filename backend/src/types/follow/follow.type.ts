export type FollowListType = "following" | "follower"

export type FollowQuery = {
    id: number
    followerId: number
    followedId: number

    follower?: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string | null
        role: string
        name: string
    }

    followed?: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string | null
        role: string
        name: string
    }
}