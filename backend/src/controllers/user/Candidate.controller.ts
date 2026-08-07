import type { NextFunction, Request, Response } from "express"
import { MulterFiles } from "../../types/multer/multer.type";
import { CandidateService } from "../../services/user/Candidate.service";

import { RequestWithCandidate, RequestWithWorkExperience, RequestWithWorkExperienceAndProject } from "../../types/express/user/candidate";
import { ExperienceProjectDto, UpdateCandidateProfileDto, UpdateTechnologiesSkyllsDto, WorkExperienceDto } from "../../types/user/candidate/candidate.dto";

export class CandidateController {
    static updateProfile = async (req: RequestWithCandidate<{}, {}, UpdateCandidateProfileDto>, res: Response, next: NextFunction) => {
        const data = req.body
        const candidate = req.candidate

        try {
            await CandidateService.updateProfile(data, candidate)

            return res.status(200).json({ message: "Perfil actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateCV = async (req: RequestWithCandidate, res: Response, next: NextFunction) => {
        const files = req.files as MulterFiles
        const candidate = req.candidate

        try {
            await CandidateService.updateCv(files, candidate)

            return res.status(200).json({ message: "CV actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteCV = async (req: RequestWithCandidate, res: Response, next: NextFunction) => {
        const candidate = req.candidate

        try {
            await CandidateService.deleteCv(candidate)

            return res.status(200).json({ message: "CV eliminado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateTechnologiesSkills = async (req: RequestWithCandidate<{}, {}, UpdateTechnologiesSkyllsDto>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const { technologiesSkills } = req.body

        try {
            await CandidateService.updateTechnologiesSkills(candidateId, technologiesSkills)

            return res.status(200).json({ message: "Tecnologías dominadas actualizadas correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static addWorkExperience = async (req: RequestWithCandidate<{}, {}, WorkExperienceDto>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const data = req.body

        try {
            await CandidateService.addWorkExperience(data, candidateId)

            return res.status(200).json({ message: "Experiencia laboral agregada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateWorkExperience = async (req: RequestWithWorkExperience<{}, {}, WorkExperienceDto>, res: Response, next: NextFunction) => {
        const workExperience = req.workExperience
        const data = req.body

        try {
            await CandidateService.updateWorkExperience(data, workExperience)

            return res.status(200).json({ message: "Experiencia laboral actualizada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteWorkExperience = async (req: RequestWithWorkExperience<{}, {}, WorkExperienceDto>, res: Response, next: NextFunction) => {
        const workExperience = req.workExperience

        try {
            await CandidateService.deleteWorkExperience(workExperience)

            return res.status(200).json({ message: "Experiencia laboral eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static addExperienceProjectToWorkExperience = async (req: RequestWithWorkExperience<{}, {}, ExperienceProjectDto>, res: Response, next: NextFunction) => {
        const workExperienceId = req.workExperience.id
        const data = req.body

        try {
            await CandidateService.addExperienceProjectToWorkExperience(data, workExperienceId)

            return res.status(200).json({ message: "Projecto agregado a experiencia laboral correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateExperienceProjectFromWorkExperience = async (req: RequestWithWorkExperienceAndProject<{}, {}, ExperienceProjectDto>, res: Response, next: NextFunction) => {
        const experienceProject = req.experienceProject
        const data = req.body

        try {
            await CandidateService.updateExperienceProjectFromWorkExperience(data, experienceProject)

            return res.status(200).json({ message: "Projecto actualzado en experiencia laboral correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteExperienceProjectFromWorkExperience = async (req: RequestWithWorkExperienceAndProject<{}, {}, WorkExperienceDto>, res: Response, next: NextFunction) => {
        const experienceProject = req.experienceProject

        try {
            await CandidateService.deleteExperienceProjectFromWorkExperience(experienceProject)

            return res.status(200).json({ message: "Experiencia laboral eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }

}