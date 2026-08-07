import type { NextFunction, Request, Response } from "express"

import { VacancyService } from "../../services/vacancy/Vacancy.service";

import { RequestWithCompany } from "../../types/express/user/company";
import { RequestWithCandidateAndVacancy, RequestWithCompanyAndVacancy, RequestWithUserAndVacancy } from "../../types/express/vacancy/vacancy";
import { RequestWithCandidate } from "../../types/express/user/candidate";
import { RequestWithUser } from "../../types/express/user/user";
import { CursorPaginationQueryParams, OffsetPaginationQueryParams } from "../../types/common/common.dto";
import { GetCompanyProfileVacanciesQueryParams, SearchVacanciesQueryParams, UpdateVacancyLimitDateDto, UpdateVacancyStatusDto, VacancyDto } from "../../types/vacancy/vacancy.dto";
import { ApplicationStatusWithCursorQueryParams } from "../../types/vacancy/vacancyApplication/vacancyApplication.dto";

export class VacancyController {
    static createVacancy = async (req: RequestWithCompany<{}, {}, VacancyDto>, res: Response, next: NextFunction) => {
        const company = req.company
        const data = req.body

        try {
            await VacancyService.createVacancy(data, company)

            return res.status(201).json({ message: "Vacante creada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteVacancy = async (req: RequestWithCompanyAndVacancy, res: Response, next: NextFunction) => {
        const vacancy = req.vacancy

        try {
            await VacancyService.deleteVacancy(vacancy)

            return res.status(200).json({ message: "Vacante eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static getVacancy = async (req: RequestWithUserAndVacancy<{}, {}, VacancyDto>, res: Response, next: NextFunction) => {
        const vacancyId = req.vacancy.id
        const user = req.user

        try {
            const data = await VacancyService.getVacancy(user, vacancyId)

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

            await VacancyService.updateVacancyStatus(data, vacancy)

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

            await VacancyService.updateVacancyLimitDate(data, vacancy)

            return res.status(200).json({ message: "Fecha límite de la vacante actualizada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static getFavoriteVacancies = async (req: RequestWithCandidate<{}, {}, {}, CursorPaginationQueryParams>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 10

        try {
            const data = await VacancyService.getFavoriteVacancies(candidateId, cursor, limit)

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
                await VacancyService.addToFavoriteVacancies(candidateId, vacancyId)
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
                await VacancyService.removeFromFavoriteVacancies(favoriteVacancy)
                return res.status(200).json({ message: "Vacante eliminada de favoritos correctamente" });
            }

            return res.status(200).json({ message: "La vacante ya no estaba en favoritos" });
        } catch (error) {
            next(error)
        }
    }

    static getAppliedVacancies = async (req: RequestWithCandidate<{}, {}, {}, ApplicationStatusWithCursorQueryParams>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const status = req.query.status
        const limit = 10

        try {
            const data = await VacancyService.getAppliedVacancies(candidateId, cursor, limit, status)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCompanyProfileVacancies = async (req: RequestWithUser<{ companyPublicId: string }, {}, {}, GetCompanyProfileVacanciesQueryParams>, res: Response, next: NextFunction) => {
        const user = req.user
        const targetCompanyPublicId = req.params.companyPublicId
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const status = req.query.status
        const limit = 10

        try {
            const data = await VacancyService.getCompanyProfileVacancies(user, targetCompanyPublicId, cursor, limit, status)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getRecommendedVacancies = async (req: RequestWithCandidate<{}, {}, {}, OffsetPaginationQueryParams>, res: Response, next: NextFunction) => {
        const candidate = req.candidate
        const limit = 10
        const page = req.query.page !== undefined ? Number(req.query.page) : 1

        try {
            const data = await VacancyService.getRecommendedVacancies(candidate, limit, page)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static searchVacancies = async (req: RequestWithCandidate<{}, {}, {}, SearchVacanciesQueryParams>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const limit = 10
        const page = req.query.page !== undefined ? Number(req.query.page) : 1

        // req.query trae strings; los convertimos aquí
        const workingMethodId = req.query.workingMethodId !== undefined ? Number(req.query.workingMethodId) : undefined
        const workdayTypeId = req.query.workdayTypeId !== undefined ? Number(req.query.workdayTypeId) : undefined
        const stateId = req.query.stateId !== undefined ? Number(req.query.stateId) : undefined
        const technologiesRequired = req.query.technologiesRequired !== undefined
            ? String(req.query.technologiesRequired).split(',').map(Number).filter(n => !Number.isNaN(n))
            : undefined

        try {
            const data = await VacancyService.searchVacancies(
                candidateId,
                { workingMethodId, workdayTypeId, stateId, technologiesRequired },
                limit,
                page
            )

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }
}
