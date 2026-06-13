export type UpdateCompanyProfileDto = {
    name: string,
    description: string,
    creationDate: string,
    webSiteUrl?: string,
    sectorId: number,
    companySizeId: number
}

export type UpdateRfcDto = {
    rfc: string,
}

export type companyIdParams = {
    companyId: string
}