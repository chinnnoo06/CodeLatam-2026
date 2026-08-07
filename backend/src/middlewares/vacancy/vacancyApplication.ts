import type { NextFunction, Request, Response } from "express"

import { HttpError } from "../../utils/error"

import VacancyApplication from "../../models/vacancy/vacancyApplication/VacancyApplication"

import { vacancyApplicationRepository } from "../../repositories/vacancy/VacancyApplication.repository"

import { RequestWithCandidateAndVacancy } from "../../types/express/vacancy/vacancy"
import { RequestWithVacancyAndVacancyApplication } from "../../types/express/vacancy/vacancyApplication"

declare global {
    namespace Express {
        interface Request {
            vacancyApplication?: VacancyApplication,
        }
    }
}

export const attachApplicationIfExists = async (req: RequestWithCandidateAndVacancy, res: Response, next: NextFunction) => {
    const vacancyId = req.vacancy.id
    const candidateId = req.candidate.id

    try {
        const vacancyApplication = await vacancyApplicationRepository.findApplication(candidateId, vacancyId)

        if (vacancyApplication) {
            req.vacancyApplication = vacancyApplication
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateApplicationExists = async (req: Request<{ vacancyApplicationId: string }>, res: Response, next: NextFunction) => {
    const { vacancyApplicationId } = req.params

    try {
        const vacancyApplication = await vacancyApplicationRepository.findById(+vacancyApplicationId)

        if (!vacancyApplication) {
            throw new HttpError(404, "La postulación no existe")
        }

        req.vacancyApplication = vacancyApplication

        next()
    } catch (error) {
        next(error)
    }
}

export const validateApplicationBelongsToVacancy = async (req: RequestWithVacancyAndVacancyApplication, res: Response, next: NextFunction) => {
    try {

        if (req.vacancyApplication.vacancyId !== req.vacancy.id) {
            throw new HttpError(403, "La postulación no pertenece a la vacante")
        }

        next()
    } catch (error) {
        next(error)
    }
}