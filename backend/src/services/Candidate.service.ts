import path from "path"
import fs from "fs";
import { HttpError } from "../utils/error";
import { candidateRepository } from "../repositories/Candidate.repository";
import { MulterFiles } from "../types/multer/multer.type";
import { deleteSingleUploadedFile } from "../utils/files";
import { UPLOADS_PATH } from "../config/env";
import Candidate from "../models/Candidate";
import { workExperienceRepository } from "../repositories/WorkExperience.repository";
import WorkExperience from "../models/WorkExperience";
import ExperienceProject from "../models/ExperienceProject";
import { ExperienceProjectDto, UpdateCandidateProfileDto, WorkExperienceDto } from "../types/candidate/candidate.dto";

const cvDir = path.resolve(UPLOADS_PATH, "profiles/candidate/cv");

export class CandidateService {
    static updateProfileService = async (data: UpdateCandidateProfileDto, candidate: Candidate) => {
        candidate.name = data.name
        candidate.surname = data.surname
        candidate.aboutMe = data.aboutMe
        candidate.dateOfBirth = data.dateOfBirth
        candidate.githubUrl = data.githubUrl || null
        candidate.portfolioUrl = data.portfolioUrl || null
        candidate.address = data.address
        candidate.sexId = data.sexId
        candidate.stateId = data.stateId
        candidate.workingMethodId = data.workingMethodId
        candidate.workdayTypeId = data.workdayTypeId
        candidate.universityId = data.universityId
        candidate.timeToCompleteStudies = data.universityId !== 55
            ? data.timeToCompleteStudies ?? null
            : null

        await candidate.save()
    }

    static updateCvService = async (files: MulterFiles, candidate: Candidate) => {
        const file = files?.cv?.[0]

        if (!file) {
            throw new HttpError(400, "cv es obligatorio")
        }

        let oldCV: string | undefined

        try {
            if (candidate.cv !== null) {
                oldCV = candidate.cv
            }

            const newCV = file.filename

            candidate.cv = newCV

            await candidate.save()
        } catch (error) {
            deleteSingleUploadedFile(file)
            throw error;
        }

        if (oldCV) {
            const filePath = path.join(cvDir, oldCV);

            try {
                fs.unlinkSync(filePath);
                console.log(`CV eliminado: ${oldCV}`);
            } catch (err: any) {
                console.error(`Error eliminando ${oldCV}`);
            }
        }
    }

    static deleteCvService = async (candidate: Candidate) => {
        let oldCV: string | undefined

        if (candidate.cv !== null) {
            oldCV = candidate.cv
        }

        candidate.cv = null

        await candidate.save()

        if (oldCV) {
            const filePath = path.join(cvDir, oldCV);

            try {
                fs.unlinkSync(filePath);
                console.log(`CV eliminado: ${oldCV}`);
            } catch (err: any) {
                console.error(`Error eliminando ${oldCV}`);
            }
        }
    }

    static updateTechnologiesSkillsService = async (candidateId: Candidate['id'], technologiesSkills: number[]) => {
        await candidateRepository.clearTechnologiesSkills(candidateId);
        await candidateRepository.addTechnologiesSkills(candidateId, technologiesSkills)
    }

    static addWorkExperienceService = async (data: WorkExperienceDto, candidateId: Candidate['id']) => {
        await workExperienceRepository.createWorkExperience({
            ...data,
            startDate: data.startDate,
            endDate: data.endDate ? data.endDate : null,
            candidateId
        })
    }

    static updateWorkExperienceService = async (data: WorkExperienceDto, workExperience: WorkExperience) => {
        workExperience.companyName = data.companyName
        workExperience.startDate = data.startDate
        workExperience.endDate = data.endDate ? data.endDate : null

        await workExperience.save()
    }

    static deleteWorkExperienceService = async (workExperience: WorkExperience) => {
        await workExperience.destroy()
    }

    static addExperienceProjectToWorkExperienceService = async (data: ExperienceProjectDto, workExperienceId: WorkExperience['id']) => {
        await workExperienceRepository.createExperienceProject({
            ...data,
            workExperienceId
        })
    }

    static updateExperienceProjectFromWorkExperienceService = async (data: ExperienceProjectDto, experienceProject: ExperienceProject) => {
        experienceProject.title = data.title
        experienceProject.description = data.description

        await experienceProject.save()
    }

    static deleteExperienceProjectFromWorkExperienceService = async (experienceProject: ExperienceProject) => {
        await experienceProject.destroy()
    }


}