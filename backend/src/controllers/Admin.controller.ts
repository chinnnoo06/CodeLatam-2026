import type { NextFunction, Request, Response } from "express"
import { AdminService } from "../services/Admin.service";
import { companyIdParams } from "../types/user/company/company.dto";

export class AdminController {

  static getUnverifiedRfcCompanies = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const companies = await AdminService.getUnverifiedRfcCompanies()

      return res.status(201).json(companies);
    } catch (error) {
      next(error)
    }
  }

  static verifyCompanyRfc = async (req: Request<companyIdParams>, res: Response, next: NextFunction) => {
    const companyId = req.params.companyId

    try {
      await AdminService.verifyCompanyRfc(+companyId)

      return res.status(201).json({ message: "Cuenta creada correctamente" });
    } catch (error) {
      next(error)
    }
  }

  static rejectCompanyRfc = async (req: Request<companyIdParams>, res: Response, next: NextFunction) => {
    const companyId = req.params.companyId

    try {
      await AdminService.rejectCompanyRfc(+companyId)

      return res.status(201).json({ message: "Acción realizada correctamente" });
    } catch (error) {
      next(error)
    }
  }

}