import { CompanyProfile } from "@/schemas/profile/profile.schema"

export type CompanyProfileProps = {
    profile: CompanyProfile,
    isOwner?: boolean
}
