import type { NextFunction, Request, Response } from "express"
import { body, query } from "express-validator"

import { HttpError } from "../../utils/error"

import Vacancy from "../../models/vacancy/Vacancy"
import favoriteVacancy from "../../models/vacancy/FavoriteVacancy"

import { vacancyRepository } from "../../repositories/vacancy/Vacancy.repository"

import { RequestWithCandidateAndVacancy, RequestWithCompanyAndVacancy } from "../../types/express/vacancy/vacancy"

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

export const validateIfVacancyIsActive = async (req: RequestWithCandidateAndVacancy, res: Response, next: NextFunction) => {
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

export const validateSearchVacanciesInput = async (req: Request, res: Response, next: NextFunction) => {
    await query('workingMethodId').optional().isInt({ min: 1 }).withMessage('Debe ser un número válido').toInt().run(req)
    await query('workdayTypeId').optional().isInt({ min: 1 }).withMessage('Debe ser un número válido').toInt().run(req)
    await query('stateId').optional().isInt({ min: 1 }).withMessage('Debe ser un número válido').toInt().run(req)

    // technologies llega como CSV: "1,2,5" -> lo convertimos a array de números
    await query('technologiesRequired').optional()
        .customSanitizer(value => typeof value === 'string' ? value.split(',').map(v => v.trim()) : value)
        .isArray({ min: 1 }).withMessage('technologiesRequired debe tener al menos una tecnología')
        .run(req)
    await query('technologiesRequired.*').isInt({ min: 1 }).withMessage('Cada tecnología debe ser un número entero').toInt().run(req)

    next()
}