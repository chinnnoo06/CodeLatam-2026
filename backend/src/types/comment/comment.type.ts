export type ParentCommentQuery = {
    id: number
    content: string
    reactionsCount: number
    repliesCount: number
    relevanceScore: number
    createdAt: Date

    user: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string | null
        role: string
    }
}

export type ReplyCommentQuery = {
    id: number
    content: string
    parentId: number
    reactionsCount: number
    createdAt: Date

    user: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string | null
        role: string
    }

    replyTo: {
        id: number

        user: {
            id: number
            publicId: string
            userName: string
        }
    } | null
}