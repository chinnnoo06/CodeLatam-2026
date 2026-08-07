
export type SearchHistoryItemQuery = {
    id: number
    resultUser: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: string
        name: string
    }
}