import { companyRepository } from "../repositories/Company.repository"
import { RFCVerificationStatus } from "../types/enums/company.enum"
import { HttpError } from "../utils/error"

export class AdminService {
    static getUnverifiedRfcCompaniesService = async () => {
        const companies = await companyRepository.getUnverifiedRfcCompanies()

        return {
            companies
        }
    }

    static verifyCompanyRfcService = async (companyId: number) => {
        const company = await companyRepository.findById(companyId)

        if(!company) throw new HttpError(404, 'No existe el usuario')

        company.rfcStatus = RFCVerificationStatus.VERIFIED

        await company.save()
    }

    static rejectCompanyRfcService = async (companyId: number) => {
        const company = await companyRepository.findById(companyId)

        if(!company) throw new HttpError(404, 'No existe el usuario')

        company.rfcStatus = RFCVerificationStatus.REJECTED

        await company.save()
    }
}