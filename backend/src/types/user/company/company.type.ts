export type TopCompanyQuery = {
    rank: number
    user: {
        id: number
        publicId: string
        userName: string
        profilePhoto: string
        role: string
        name: string
        companyId: number
    }
}