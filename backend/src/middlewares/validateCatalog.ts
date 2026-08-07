import type { NextFunction, Request, Response } from "express"

import { HttpError } from "../utils/error"

import State from "../models/catalog/State"
import WorkingMethod from "../models/catalog/WorkingMethod"
import Sector from "../models/catalog/Sector"
import CompanySize from "../models/catalog/CompanySize"
import Technology from "../models/catalog/Technology"
import WorkdayType from "../models/catalog/WorkdayType"
import { catalogRepository } from "../repositories/Catalog.repository"

type validateCatalogCandidateBody = {
    sexId?: number,
    stateId?: number,
    workingMethodId?: number,
    workdayTypeId?: number,
    universityId?: number,
    technologiesSkills?: number[]
}

export const validateCatalogCandidate = async (req: Request<{}, {}, validateCatalogCandidateBody>, res: Response, next: NextFunction) => {
    const { sexId, stateId, workingMethodId, workdayTypeId, universityId, technologiesSkills } = req.body

    try {
        if (sexId !== undefined) {
            if (!await catalogRepository.findSexById(sexId)) {
                throw new HttpError(404, "El sexo que intenta agregar no existe")
            }
        }

        if (stateId !== undefined) {
            if (!await catalogRepository.findStateById(stateId)) {
                throw new HttpError(404, "El estado que intenta agregar no existe")
            }
        }

        if (workingMethodId !== undefined) {
            if (!await catalogRepository.findWorkingMethodById(workingMethodId)) {
                throw new HttpError(404, "El método de trabajo que intenta agregar no existe")
            }
        }

        if (workdayTypeId !== undefined) {
            if (!await catalogRepository.findWorkdayTypeById(workdayTypeId)) {
                throw new HttpError(404, "El tipo de jornada laboral que intenta agregar no existe")
            }
        }

        if (universityId !== undefined) {
            if (!await catalogRepository.findUniversityById(universityId)) {
                throw new HttpError(404, "La universidad que intenta agregar no existe")
            }
        }

        if (Array.isArray(technologiesSkills) && technologiesSkills.length > 0) {
            const existingTechnologies = await catalogRepository.findTechnologiesByIds(technologiesSkills)

            const existingIds = existingTechnologies.map(t => t.id)
            const invalidIds = technologiesSkills.filter((id: number) => !existingIds.includes(id))

            if (invalidIds.length > 0) {
                throw new HttpError(404, `Las siguientes tecnologías no existen: ${invalidIds.join(', ')}`)
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}

type validateCatalogCompanyBody = {
    sectorId?: number,
    companySizeId?: number
}

export const validateCatalogCompany = async (req: Request<{}, {}, validateCatalogCompanyBody>, res: Response, next: NextFunction) => {
    const { sectorId, companySizeId } = req.body

    try {
        if (sectorId !== undefined) {
            if (!await catalogRepository.findSectorById(sectorId)) {
                throw new HttpError(404, "El sector que intenta agregar no existe")
            }
        }

        if (companySizeId !== undefined) {
            if (!await catalogRepository.findCompanySizeById(companySizeId)) {
                throw new HttpError(404, "El tamaño de empresa que intenta agregar no existe")
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}

type validateCatalogVacancyBody = {
    stateId?: number,
    workingMethodId?: number,
    workdayTypeId?: number,
    technologiesRequired?: number[]
}

export const validateCatalogVacancy = async (req: Request<{}, {}, validateCatalogVacancyBody>, res: Response, next: NextFunction) => {
    const { stateId, workingMethodId, workdayTypeId, technologiesRequired } = req.body

    try {
        if (stateId !== undefined) {
            if (!await catalogRepository.findStateById(stateId)) {
                throw new HttpError(404, "El estado que intenta agregar no existe")
            }
        }

        if (workingMethodId !== undefined) {
            if (!await catalogRepository.findWorkingMethodById(workingMethodId)) {
                throw new HttpError(404, "El método de trabajo que intenta agregar no existe")
            }
        }

        if (workdayTypeId !== undefined) {
            if (!await catalogRepository.findWorkdayTypeById(workdayTypeId)) {
                throw new HttpError(404, "El tipo de jornada laboral que intenta agregar no existe")
            }
        }

        if (Array.isArray(technologiesRequired) && technologiesRequired.length > 0) {
            const existingTechnologies = await catalogRepository.findTechnologiesByIds(technologiesRequired)

            const existingIds = existingTechnologies.map(t => t.id)
            const invalidIds = technologiesRequired.filter((id: number) => !existingIds.includes(id))

            if (invalidIds.length > 0) {
                throw new HttpError(404, `Las siguientes tecnologías no existen: ${invalidIds.join(', ')}`)
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}

type validateCatalogSearchVacancyQuery = {
    stateId?: number,
    workingMethodId?: number,
    workdayTypeId?: number,
    technologiesRequired?: number[]
}

export const validateCatalogSearchVacancy = async (req: Request<{}, {}, {}, validateCatalogSearchVacancyQuery>, res: Response, next: NextFunction) => {
    const { stateId, workingMethodId, workdayTypeId, technologiesRequired } = req.query

    try {
        if (stateId !== undefined) {
            if (!await catalogRepository.findStateById(stateId)) {
                throw new HttpError(404, "El estado que intenta agregar no existe")
            }
        }

        if (workingMethodId !== undefined) {
            if (!await catalogRepository.findWorkingMethodById(workingMethodId)) {
                throw new HttpError(404, "El método de trabajo que intenta agregar no existe")
            }
        }

        if (workdayTypeId !== undefined) {
            if (!await catalogRepository.findWorkdayTypeById(workdayTypeId)) {
                throw new HttpError(404, "El tipo de jornada laboral que intenta agregar no existe")
            }
        }

        if (Array.isArray(technologiesRequired) && technologiesRequired.length > 0) {
            const existingTechnologies = await catalogRepository.findTechnologiesByIds(technologiesRequired)

            const existingIds = existingTechnologies.map(t => t.id)
            const invalidIds = technologiesRequired.filter((id: number) => !existingIds.includes(id))

            if (invalidIds.length > 0) {
                throw new HttpError(404, `Las siguientes tecnologías no existen: ${invalidIds.join(', ')}`)
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}