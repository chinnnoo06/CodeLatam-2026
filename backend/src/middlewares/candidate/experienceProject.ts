import type { NextFunction, Request, Response } from "express"
import { body } from "express-validator"
import { HttpError } from "../../utils/error"

import ExperienceProject from "../../models/user/candidate/ExperienceProject"

import { RequestWithWorkExperienceAndProject } from "../../types/express/user/candidate"

import { workExperienceRepository } from "../../repositories/user/candidate/WorkExperience.repository"

declare global {
    namespace Express {
        interface Request {
            experienceProject?: ExperienceProject
        }
    }
}

export const validateExperienceProjectInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('title').notEmpty().withMessage('El título es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres').run(req)
    await body('description').trim().notEmpty().withMessage('La descripción del es obligatoria').isLength({ max: 500 }).withMessage('Máximo 500 caracteres').run(req)

    next()
}

export const validateExperienceProjectExists = async (req: Request, res: Response, next: NextFunction) => {
    const { projectId } = req.params
    try {
        const experienceProject = await workExperienceRepository.findExperienceProjectById(+projectId)

        if (!experienceProject) {
            throw new HttpError(404, "El projecto no existe")
        }

        req.experienceProject = experienceProject

        next()
    } catch (error) {
        next(error)
    }
}

export const validateExperienceProjectBelongsToWorkExperience = async (req: RequestWithWorkExperienceAndProject, res: Response, next: NextFunction) => {
    try {
        if (req.workExperience.id !== req.experienceProject.workExperienceId) {
            throw new HttpError(401, "Acción invalida")
        }

        next()
    } catch (error) {
        next(error)
    }
}