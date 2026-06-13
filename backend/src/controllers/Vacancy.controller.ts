import type { NextFunction, Request, Response } from "express"

import { VacancyService } from "../services/Vacancy.service";

import { RequestWithCandidate, RequestWithCandidateAndVacancy, RequestWithCompany, RequestWithCompanyAndVacancy, RequestWithUser, RequestWithUserAndVacancy } from "../types/express/request";

import { CursorPaginationQuery } from "../types/common/common.dto";
import { getCompanyProfileVacanciesQuery, UpdateVacancyLimitDateDto, UpdateVacancyStatusDto, VacancyDto } from "../types/vacancy/vacancy.dto";
import { ApplicationStatusWithCursorQuery } from "../types/vacancy/vacancyApplication/vacancyApplication.dto";

export class VacancyController {
    static createVacancy = async (req: RequestWithCompany<{}, {}, VacancyDto>, res: Response, next: NextFunction) => {
        const companyId = req.company.id
        const data = req.body

        try {
            await VacancyService.createVacancyService(data, companyId)

            return res.status(201).json({ message: "Vacante creada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteVacancy = async (req: RequestWithCompanyAndVacancy, res: Response, next: NextFunction) => {
        const vacancy = req.vacancy

        try {
            await VacancyService.deleteVacancyService(vacancy)

            return res.status(200).json({ message: "Vacante eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static getVacancy = async (req: RequestWithUserAndVacancy<{}, {}, VacancyDto>, res: Response, next: NextFunction) => {
        const vacancyId = req.vacancy.id
        const user = req.user

        try {
            const data = await VacancyService.getVacancyService(user, vacancyId)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static updateVacancyStatus = async (req: RequestWithCompanyAndVacancy<{}, {}, UpdateVacancyStatusDto>, res: Response, next: NextFunction) => {
        const vacancy = req.vacancy
        const data = req.body

        try {
            if (vacancy.isPaused === data.isPaused) {
                return res.status(200).json({
                    message: data.isPaused ? "La vacante ya se encuentra pausada" : "La vacante ya se encuentra activa"
                })
            }

            await VacancyService.updateVacancyStatusService(data, vacancy)

            return res.status(200).json({ message: "Estatús de la vacante actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateVacancyLimitDate = async (req: RequestWithCompanyAndVacancy<{}, {}, UpdateVacancyLimitDateDto>, res: Response, next: NextFunction) => {
        const vacancy = req.vacancy
        const data = req.body

        try {
            if (vacancy.limitDate === data.limitDate) {
                return res.status(200).json({
                    message: `La fecha límite de la vacante ya es ${data.limitDate}`
                })
            }

            await VacancyService.updateVacancyLimitDateService(data, vacancy)

            return res.status(200).json({ message: "Fecha límite de la vacante actualizada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static getFavoriteVacancies = async (req: RequestWithCandidate<{}, {}, {}, CursorPaginationQuery>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 10

        try {
            const data = await VacancyService.getFavoriteVacanciesService(candidateId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static addToFavoriteVacancies = async (req: RequestWithCandidateAndVacancy, res: Response, next: NextFunction) => {
        const vacancyId = req.vacancy.id
        const candidateId = req.candidate.id

        try {
            if (!req.favoriteVacancy) {
                await VacancyService.addToFavoriteVacanciesService(candidateId, vacancyId)
                return res.status(201).json({ message: "Vacante agregada a favoritos correctamente" });
            }

            return res.status(200).json({ message: "La vacante ya estaba en favoritos" });
        } catch (error) {
            next(error)
        }
    }

    static removeFromFavoriteVacancies = async (req: Request, res: Response, next: NextFunction) => {
        const favoriteVacancy = req.favoriteVacancy

        try {
            if (favoriteVacancy) {
                await VacancyService.removeFromFavoriteVacanciesService(favoriteVacancy)
                return res.status(200).json({ message: "Vacante eliminada de favoritos correctamente" });
            }

            return res.status(200).json({ message: "La vacante ya no estaba en favoritos" });
        } catch (error) {
            next(error)
        }
    }

    static getAppliedVacancies = async (req: RequestWithCandidate<{}, {}, {}, ApplicationStatusWithCursorQuery>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const status = req.query.status
        const limit = 10

        try {
            const data = await VacancyService.getAppliedVacanciesService(candidateId, cursor, limit, status)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCompanyProfileVacancies = async (req: RequestWithUser<{ companyPublicId: string }, {}, {}, getCompanyProfileVacanciesQuery>, res: Response, next: NextFunction) => {
        const user = req.user
        const targetCompanyPublicId = req.params.companyPublicId
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const status = req.query.status
        const limit = 10

        try {
            const data = await VacancyService.getCompanyProfileVacanciesService(user, targetCompanyPublicId, cursor, limit, status)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }
}