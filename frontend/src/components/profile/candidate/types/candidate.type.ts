import { Candidate } from "@/schemas/candidate/candidate.schema"
import { CatalogCandidateFormResponse } from "@/schemas/catalog/catalog.response.schema"
import { CandidateProfile } from "@/schemas/profile/profile.schema"

export type CandidateProfileProps = {
    profile: CandidateProfile,
    isOwner?: boolean
}

export type EditProfileProps = {
    profile: Candidate,
    catalogs: CatalogCandidateFormResponse
}