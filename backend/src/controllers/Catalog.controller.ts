import type { NextFunction, Request, Response } from "express"
import { CatalogService } from "../services/Catalog.service"

export class CatalogController {

  static getCatalogCandidateForm = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await CatalogService.getCatalogCandidateForm()

      return res.status(201).json(data);
    } catch (error) {
      next(error)
    }
  }

  static getCatalogCompanyForm = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await CatalogService.getCatalogCompanyForm()

      return res.status(201).json(data);
    } catch (error) {
      next(error)
    }
  }

  static getTechnologies = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const technologies = await CatalogService.getTechnologies()

      return res.status(201).json({ technologies });
    } catch (error) {
      next(error)
    }
  }

  static getCatalogVacancyForm = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await CatalogService.getCatalogVacancyForm()

      return res.status(201).json(data);
    } catch (error) {
      next(error)
    }
  }
}