import type { NextFunction, Request, Response } from "express"
import Sex from "../models/Sex"
import State from "../models/State"
import WorkingMethod from "../models/WorkingMethod"
import University from "../models/University"
import { HttpError } from "../utils/error"
import Sector from "../models/Sector"
import CompanySize from "../models/CompanySize"
import Technology from "../models/Technology"
import WorkdayType from "../models/WorkdayType"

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
            if (!await Sex.findByPk(+sexId)) {
                throw new HttpError(404, "El sexo que intenta agregar no existe")
            }
        }

        if (stateId !== undefined) {
            if (!await State.findByPk(+stateId)) {
                throw new HttpError(404, "El estado que intenta agregar no existe")
            }
        }

        if (workingMethodId !== undefined) {
            if (!await WorkingMethod.findByPk(+workingMethodId)) {
                throw new HttpError(404, "El método de trabajo que intenta agregar no existe")
            }
        }

        if (workdayTypeId !== undefined) {
            if (!await WorkdayType.findByPk(+workdayTypeId)) {
                throw new HttpError(404, "El tipo de jornada laboral que intenta agregar no existe")
            }
        }

        if (universityId !== undefined) {
            if (!await University.findByPk(+universityId)) {
                throw new HttpError(404, "La universidad que intenta agregar no existe")
            }
        }

        if (Array.isArray(technologiesSkills) && technologiesSkills.length > 0) {
            const existingTechnologies = await Technology.findAll({
                where: { id: technologiesSkills }
            });

            const existingIds = existingTechnologies.map(t => t.id);
            const invalidIds = technologiesSkills.filter((id: number) => !existingIds.includes(id));

            if (invalidIds.length > 0) {
                throw new HttpError(404, `Las siguientes tecnologías no existen: ${invalidIds.join(', ')}`);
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
            if (!await Sector.findByPk(+sectorId)) {
                throw new HttpError(404, "El sector que intenta agregar no existe")
            }
        }

        if (companySizeId !== undefined) {
            if (!await CompanySize.findByPk(+companySizeId)) {
                throw new HttpError(404, "El tamaño de empresa que intenta agregar no existe")
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}

type validateCatalogVacancyProps = {
    stateId?: number,
    workingMethodId?: number,
    workdayTypeId?: number,
    technologiesRequired?: number[]
}

export const validateCatalogVacancy = async (req: Request<{}, {}, validateCatalogVacancyProps>, res: Response, next: NextFunction) => {
    const { stateId, workingMethodId, workdayTypeId, technologiesRequired } = req.body

    try {
        if (stateId !== undefined) {
            if (!await State.findByPk(+stateId)) {
                throw new HttpError(404, "El estado que intenta agregar no existe")
            }
        }

        if (workingMethodId !== undefined) {
            if (!await WorkingMethod.findByPk(+workingMethodId)) {
                throw new HttpError(404, "El método de trabajo que intenta agregar no existe")
            }
        }

        if (workdayTypeId !== undefined) {
            if (!await WorkdayType.findByPk(+workdayTypeId)) {
                throw new HttpError(404, "El tipo de jornada laboral que intenta agregar no existe")
            }
        }

        if (Array.isArray(technologiesRequired) && technologiesRequired.length > 0) {
            const existingTechnologies = await Technology.findAll({
                where: { id: technologiesRequired }
            });

            const existingIds = existingTechnologies.map(t => t.id);
            const invalidIds = technologiesRequired.filter((id: number) => !existingIds.includes(id));

            if (invalidIds.length > 0) {
                throw new HttpError(404, `Las siguientes tecnologías no existen: ${invalidIds.join(', ')}`);
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}
