import { CandidateProfile } from "@/schemas/profile/profile.schema"

export type CandidateProfileProps = {
    profile: CandidateProfile,
    isOwner?: boolean
}
