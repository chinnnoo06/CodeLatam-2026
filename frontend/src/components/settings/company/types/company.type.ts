import { CatalogCompanyFormResponse } from "@/schemas/catalog/catalog.response.schema"
import { Company } from "@/schemas/user/company/company.schema"

export type EditProfileProps = {
    profile: Company,
    catalogs: CatalogCompanyFormResponse
}
