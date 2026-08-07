import { Candidate } from "@/schemas/user/candidate/candidate.schema"
import { CatalogCandidateFormResponse } from "@/schemas/catalog/catalog.response.schema"

export type EditProfileProps = {
    profile: Candidate,
    catalogs: CatalogCandidateFormResponse
}
