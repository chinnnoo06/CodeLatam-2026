export type UserRole = "candidate" | "company" | "admin";

export type UserPayload = {
    id: number,
    role: UserRole
}

export type SearchUsersQuery = {
    id: number
    publicId: string
    userName: string
    profilePhoto: string
    role: string
    name: string
}

export type TopUserSuggestionQuery = {
    id: number
    publicId: string
    userName: string
    profilePhoto: string
    role: string
    name: string
    mutualFollows: number
    candidateId: number | null
    companyId: number | null
}
