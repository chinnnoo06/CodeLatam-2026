import type { NextFunction, Request, Response } from "express"
import { MulterFiles } from "../types/multer/multer.type";
import { CandidateService } from "../services/Candidate.service";
import { RequestWithCandidate, RequestWithWorkExperience, RequestWithWorkExperienceAndProject } from "../types/express/request";
import { ExperienceProjectDto, UpdateCandidateProfileDto, UpdateTechnologiesSkyllsDto, WorkExperienceDto } from "../types/candidate/candidate.dto";

export class CandidateController {
    static updateProfile = async (req: RequestWithCandidate<{}, {}, UpdateCandidateProfileDto>, res: Response, next: NextFunction) => {
        const data = req.body
        const candidate = req.candidate

        try {
            await CandidateService.updateProfileService(data, candidate)

            return res.status(200).json({ message: "Perfil actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateCV = async (req: RequestWithCandidate, res: Response, next: NextFunction) => {
        const files = req.files as MulterFiles
        const candidate = req.candidate

        try {
            await CandidateService.updateCvService(files, candidate)

            return res.status(200).json({ message: "CV actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteCV = async (req: RequestWithCandidate, res: Response, next: NextFunction) => {
        const candidate = req.candidate

        try {
            await CandidateService.deleteCvService(candidate)

            return res.status(200).json({ message: "CV eliminado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateTechnologiesSkills = async (req: RequestWithCandidate<{}, {}, UpdateTechnologiesSkyllsDto>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const { technologiesSkills } = req.body

        try {
            await CandidateService.updateTechnologiesSkillsService(candidateId, technologiesSkills)

            return res.status(200).json({ message: "Tecnologías dominadas actualizadas correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static addWorkExperience = async (req: RequestWithCandidate<{}, {}, WorkExperienceDto>, res: Response, next: NextFunction) => {
        const candidateId = req.candidate.id
        const data = req.body

        try {
            await CandidateService.addWorkExperienceService(data, candidateId)

            return res.status(200).json({ message: "Experiencia laboral agregada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateWorkExperience = async (req: RequestWithWorkExperience<{}, {}, WorkExperienceDto>, res: Response, next: NextFunction) => {
        const workExperience = req.workExperience
        const data = req.body

        try {
            await CandidateService.updateWorkExperienceService(data, workExperience)

            return res.status(200).json({ message: "Experiencia laboral actualizada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteWorkExperience = async (req: RequestWithWorkExperience<{}, {}, WorkExperienceDto>, res: Response, next: NextFunction) => {
        const workExperience = req.workExperience

        try {
            await CandidateService.deleteWorkExperienceService(workExperience)

            return res.status(200).json({ message: "Experiencia laboral eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static addExperienceProjectToWorkExperience = async (req: RequestWithWorkExperience<{}, {}, ExperienceProjectDto>, res: Response, next: NextFunction) => {
        const workExperienceId = req.workExperience.id
        const data = req.body

        try {
            await CandidateService.addExperienceProjectToWorkExperienceService(data, workExperienceId)

            return res.status(200).json({ message: "Projecto agregado a experiencia laboral correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateExperienceProjectFromWorkExperience = async (req: RequestWithWorkExperienceAndProject<{}, {}, ExperienceProjectDto>, res: Response, next: NextFunction) => {
        const experienceProject = req.experienceProject
        const data = req.body

        try {
            await CandidateService.updateExperienceProjectFromWorkExperienceService(data, experienceProject)

            return res.status(200).json({ message: "Projecto actualzado en experiencia laboral correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteExperienceProjectFromWorkExperience = async (req: RequestWithWorkExperienceAndProject<{}, {}, WorkExperienceDto>, res: Response, next: NextFunction) => {
        const experienceProject = req.experienceProject

        try {
            await CandidateService.deleteExperienceProjectFromWorkExperienceService(experienceProject)

            return res.status(200).json({ message: "Experiencia laboral eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }

}