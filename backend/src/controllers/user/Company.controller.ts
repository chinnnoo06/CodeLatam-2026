import type { NextFunction, Request, Response } from "express"

import { CompanyService } from "../../services/user/Company.service";

import { MulterFiles } from "../../types/multer/multer.type";
import { RequestWithCompany } from "../../types/express/user/company";
import { UpdateCompanyProfileDto, UpdateRfcDto } from "../../types/user/company/company.dto";

export class CompanyController {
    static updateProfile = async (req: RequestWithCompany<{}, {}, UpdateCompanyProfileDto>, res: Response, next: NextFunction) => {
        const data = req.body
        const company = req.company

        try {
            await CompanyService.updateProfile(data, company)

            return res.status(200).json({ message: "Perfil actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateRfc = async (req: RequestWithCompany<{}, {}, UpdateRfcDto>, res: Response, next: NextFunction) => {
        const { rfc } = req.body
        const files = req.files as MulterFiles
        const company = req.company

        try {
            await CompanyService.updateRfc(rfc, files, company)
            return res.status(200).json({ message: "RFC actualizado correctamente, espere verificación" });
        } catch (error) {
            next(error)
        }
    }

}