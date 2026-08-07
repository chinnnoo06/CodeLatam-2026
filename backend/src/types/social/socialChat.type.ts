export type SocialChatQuery = {
    id: number
    firstUser: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: string,
        name: string
    }
    secondUser: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: string,
        name: string
    }
}

export type SocialChatPreviewQuery = {
    id: number
    firstUser: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: string,
        name: string
    }
    secondUser: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: string,
        name: string
    }
    socialMessages: {
        content: string
        senderId: number
        isRead: boolean
        createdAt: Date
    }
}