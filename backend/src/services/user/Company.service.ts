import path from "path"
import fs from "fs";
import { HttpError } from "../../utils/error";
import { deleteSingleUploadedFile } from "../../utils/files";
import { UPLOADS_PATH } from "../../config/env";
import { MulterFiles } from "../../types/multer/multer.type";
import { UpdateCompanyProfileDto } from "../../types/user/company/company.dto";
import Company from "../../models/user/Company";
import { RFCVerificationStatus } from "../../types/enums/company.enum";

const proofOfTaxStatusDir = path.resolve(UPLOADS_PATH, "profiles/company/tax");

export class CompanyService {

    static updateProfile = async (data: UpdateCompanyProfileDto, company: Company) => {
        company.name = data.name
        company.description = data.description
        company.creationDate = data.creationDate
        company.webSiteUrl = data.webSiteUrl || null
        company.sectorId = data.sectorId
        company.companySizeId = data.companySizeId

        await company.save()
    }

    static updateRfc = async (rfc: string, files: MulterFiles, company: Company) => {
        const file = files?.proofOfTaxStatus?.[0]

        if (!file) {
            throw new HttpError(400, "El PDF proofOfTaxStatus es obligatorio")
        }

        let oldFile: string

        try {
            if (company.rfcStatus === RFCVerificationStatus.PENDING) {
                throw new HttpError(400, "Acción no valida")
            }

            if (company.rfc === rfc) {
                throw new HttpError(400, "Ingresa un RFC diferente al actual")
            }

            oldFile = company.proofOfTaxStatus

            const newFile = file.filename

            company.rfc = rfc
            company.proofOfTaxStatus = newFile
            company.rfcStatus = RFCVerificationStatus.PENDING

            await company.save()
        } catch (error) {
            deleteSingleUploadedFile(file)
            throw error;
        }

        if (oldFile) {
            const filePath = path.join(proofOfTaxStatusDir, oldFile);
            try {
                fs.unlinkSync(filePath);
                console.log(`ProofOfTaxStatus eliminada: ${oldFile}`);
            } catch (err: any) {
                console.error(`Error eliminando ${oldFile}`);
            }
        }
    }
}