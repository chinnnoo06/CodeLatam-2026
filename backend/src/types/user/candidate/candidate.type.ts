export type CandidateUserSuggestionByEntityQuery = {
    id: number
    publicId: string
    userName: string
    profilePhoto: string
    role: string
    name: string
    mutualFollows: number
}

export type CandidateUserSuggestionQuery = {
    rank: number
    user: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: string
        name: string
    }
}