export type PublicationQuery = {
    id: number
    publicId: string
    content: string
    hideLikes: boolean
    hideComments: boolean
    reactionsCount: number
    commentsCount: number
    createdAt: Date
    user: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: "candidate" | "company"
        name: string
    }
    imagesPublication: [
        {
            image: string
            order: number
        }
    ]
}

export type FeedPublicationQuery = PublicationQuery & {
    relevanceScore: number
}