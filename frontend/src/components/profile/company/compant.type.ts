import { CatalogCompanyFormResponse } from "@/schemas/catalog/catalog.response.schema"
import { Company } from "@/schemas/company/company.schema"
import { CompanyProfile } from "@/schemas/profile/profile.schema"

export type CompanyProfileProps = {
    profile: CompanyProfile,
    isOwner?: boolean
}

export type EditProfileProps = {
    profile: Company,
    catalogs: CatalogCompanyFormResponse
}