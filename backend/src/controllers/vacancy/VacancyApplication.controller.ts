import type { NextFunction, Request, Response } from "express"

import { VacancyApplicationService } from "../../services/vacancy/VacancyApplication.service";

import { RequestWithCandidateAndVacancy, RequestWithCompanyAndVacancy } from "../../types/express/vacancy/vacancy";
import { RequestWithCompanyAndVacancyAndVacancyApplication } from "../../types/express/vacancy/vacancyApplication";
import { VacancyApplicationStatus } from "../../types/enums/vacancy.enum";
import { ApplicationStatusWithCursorAndSearchQueryParams, UpdateVacancyApplicationStatusDto } from "../../types/vacancy/vacancyApplication/vacancyApplication.dto";

export class VacancyApplicationController {

    static getApplications = async (req: RequestWithCompanyAndVacancy<{}, {}, {}, ApplicationStatusWithCursorAndSearchQueryParams>, res: Response, next: NextFunction) => {
        const vacancyId = req.vacancy.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const status = req.query.status
        const limit = 20
        const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;
        const userId = req.company.userId

        try {
            const vacancyApplications = await VacancyApplicationService.getApplications(userId, vacancyId, cursor, limit, search, status)

            return res.status(200).json(vacancyApplications);
        } catch (error) {
            next(error)
        }
    }

    static createApplication = async (req: RequestWithCandidateAndVacancy, res: Response, next: NextFunction) => {
        const candidate = req.candidate
        const vacancy = req.vacancy

        try {
            if (!req.vacancyApplication) {
                await VacancyApplicationService.createApplication(candidate, vacancy)

                return res.status(201).json({ message: "Postulación realizada correctamente" });
            }

            return res.status(200).json({ message: "Ya existía la Postulación" });
        } catch (error) {
            next(error)
        }
    }

    static updateApplicationStatus = async (req: RequestWithCompanyAndVacancyAndVacancyApplication<{}, {}, UpdateVacancyApplicationStatusDto>, res: Response, next: NextFunction) => {
        const vacancyApplication = req.vacancyApplication
        const companyUserId = req.company.userId
        const vacancyTittle = req.vacancy.title
        const data = req.body

        try {
            if (vacancyApplication.status === data.status) {
                const statusMessages: Record<VacancyApplicationStatus, string> = {
                    applied: "aplicada",
                    reviewing: "en revisión",
                    accepted: "aceptada",
                    rejected: "rechazada"
                }

                return res.status(200).json({
                    message: `La postulación ya se encuentra en el estatus ${statusMessages[data.status]}`
                })
            }

            await VacancyApplicationService.updateApplicationStatus(data, vacancyApplication, companyUserId, vacancyTittle)

            return res.status(200).json({ message: "Estatus de la postulación actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }
}
