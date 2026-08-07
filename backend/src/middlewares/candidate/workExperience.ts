import type { NextFunction, Request, Response } from "express"
import { body } from "express-validator"
import WorkExperience from "../../models/user/candidate/WorkExperience"
import { HttpError } from "../../utils/error"
import { workExperienceRepository } from "../../repositories/user/candidate/WorkExperience.repository"
import { RequestWithCandidateAndWorkExperience } from "../../types/express/user/candidate"

declare global {
    namespace Express {
        interface Request {
            workExperience?: WorkExperience
        }
    }
}

export const validateWorkExperienceInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('companyName').notEmpty().withMessage('El nombre de emprea es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres').run(req)
    await body('startDate').isISO8601({ strict: true }).withMessage('La fecha inicial debe tener formato YYYY-MM-DD válido')
        .custom((value) => {
            const [year, month, day] = value.split('-').map(Number)

            const input = new Date(year, month - 1, day)

            // validar que la fecha exista
            if (isNaN(input.getTime())) {
                throw new Error('La fecha inicial no es válida')
            }

            const today = new Date()
            today.setHours(0, 0, 0, 0)

            if (input > today) {
                throw new Error('La fecha inicial no puede ser mayor a la actual')
            }

            return true
        }).run(req)
    await body('endDate')
        .optional()
        .isISO8601({ strict: true }).withMessage('La fecha final debe tener formato YYYY-MM-DD válido')
        .custom((value, { req }) => {

            const [endY, endM, endD] = value.split('-').map(Number)
            const end = new Date(endY, endM - 1, endD)

            if (isNaN(end.getTime())) {
                throw new Error('La fecha final no es válida')
            }

            const today = new Date()
            today.setHours(0, 0, 0, 0)

            if (end > today) {
                throw new Error('La fecha final no puede ser mayor a la actual')
            }

            if (req.body.startDate) {
                const [startY, startM, startD] = req.body.startDate.split('-').map(Number)
                const start = new Date(startY, startM - 1, startD)

                if (end < start) {
                    throw new Error('La fecha final no puede ser menor a la inicial')
                }
            }

            return true
        }).run(req)

    next()
}

export const validateWorkExperienceExists = async (req: Request, res: Response, next: NextFunction) => {
    const { experienceId } = req.params
    try {
        const workExperience = await workExperienceRepository.findById(+experienceId)

        if (!workExperience) {
            throw new HttpError(404, "La experiencia de trabajo no existe")
        }

        req.workExperience = workExperience

        next()
    } catch (error) {
        next(error)
    }
}

export const validateHasAccessToWorkExperience = async (req: RequestWithCandidateAndWorkExperience, res: Response, next: NextFunction) => {
    try {
        if (req.candidate.id !== req.workExperience.candidateId) {
            throw new HttpError(401, "Acción invalida")
        }

        next()
    } catch (error) {
        next(error)
    }
}