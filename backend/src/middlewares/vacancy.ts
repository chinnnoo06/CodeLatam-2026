import type { NextFunction, Request, Response } from "express"
import { body } from "express-validator"
import { HttpError } from "../utils/error"
import { RequestWithCandidateAndVacancy, RequestWithCompanyAndVacancy, RequestWithVacancyAndVacancyApplication } from "../types/express/request"
import Vacancy from "../models/Vacancy"
import favoriteVacancy from "../models/FavoriteVacancy"
import { vacancyRepository } from "../repositories/Vacancy.repository"
import { SimpleStatus } from "../types/enums/commom.enum"

declare global {
    namespace Express {
        interface Request {
            vacancy?: Vacancy,
            favoriteVacancy?: favoriteVacancy
        }
    }
}

export const validateVacancyInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('title').notEmpty().withMessage('El titulo es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres').run(req)
    await body('description').trim().notEmpty().withMessage('La descripción es obligatoria').isLength({ max: 2000 }).withMessage('Máximo 2000 caracteres').run(req)
    await body('workingMethodId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El metodo de trabajo es obligatorio').run(req)
    await body('workdayTypeId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El tipo de jornada laboral es obligatorio').run(req)
    await body('stateId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El estado es obligatorio').run(req)
    await body('address').notEmpty().withMessage('La dirección es obligatoria').isLength({ max: 150 }).withMessage('Máximo 150 caracteres').run(req)
    await body('limitDate')
        .isISO8601({ strict: true }).withMessage('La fecha debe tener formato YYYY-MM-DD válido')
        .custom((value) => {
            const [year, month, day] = value.split('-').map(Number)

            const input = new Date(year, month - 1, day) // LOCAL, no UTC

            // validar que la fecha exista
            if (isNaN(input.getTime())) {
                throw new Error('La fecha no es válida')
            }

            const today = new Date()
            today.setHours(0, 0, 0, 0)

            if (input < today) {
                throw new Error('La fecha no puede ser menor a la actual')
            }

            return true
        }).run(req)
    await body('technologiesRequired').notEmpty().withMessage('technologiesRequired es obligatorio').isArray().withMessage('technologiesRequired debe ser un arreglo').run(req)
    await body('technologiesRequired.*').isInt().withMessage('Cada tecnología debe ser un número entero').run(req)
    next()
}

export const validateVacancyExists = async (req: Request<{ vacancyPublicId: string }>, res: Response, next: NextFunction) => {
    const { vacancyPublicId } = req.params

    try {
        const vacancy = await vacancyRepository.findByPublicId(vacancyPublicId)

        if (!vacancy) {
            throw new HttpError(404, "La vacante no existe")
        }

        req.vacancy = vacancy
        
        next()
    } catch (error) {
        next(error)
    }
}

export const validateHasAccessToVacancy = async (req: RequestWithCompanyAndVacancy, res: Response, next: NextFunction) => {
    try {
        if (req.company.id !== req.vacancy.companyId) {
            throw new HttpError(401, "Acción invalida")
        }
        next()
    } catch (error) {
        next(error)
    }
}

export const validateFavoriteVacancyExists = async (req: RequestWithCandidateAndVacancy, res: Response, next: NextFunction) => {
    const vacancyId = req.vacancy.id
    const candidateId = req.candidate.id

    try {
        const favoriteVacancy = await vacancyRepository.findFavoriteVacancy(candidateId, vacancyId)

        if (favoriteVacancy) {
            req.favoriteVacancy = favoriteVacancy
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateIfVacancyIsActive = async (req: RequestWithVacancyAndVacancyApplication, res: Response, next: NextFunction) => {
    const todayString = new Date().toLocaleDateString('en-CA')

    try {
        if (req.vacancy.isPaused || req.vacancy.limitDate < todayString) {
            throw new HttpError(401, "Esta vacante esta pausada o vencida")
        }

        next()
    } catch (error) {
        next(error)
    }
}