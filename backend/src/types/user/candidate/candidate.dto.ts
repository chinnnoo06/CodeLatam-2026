import { TimeToCompleteStudies } from "../../enums/candidate.enum"

export type UpdateCandidateProfileDto = {
    name: string,
    surname: string,
    aboutMe: string,
    dateOfBirth: string,
    githubUrl?: string,
    portfolioUrl?: string,
    address: string,
    sexId: number,
    stateId: number,
    workingMethodId: number,
    workdayTypeId: number,
    universityId: number,
    timeToCompleteStudies?: TimeToCompleteStudies
}

export type UpdateTechnologiesSkyllsDto = {
    technologiesSkills: number[]
}

export type WorkExperienceDto = {
    companyName: string,
    startDate: string,
    endDate?: string
}

export type ExperienceProjectDto = {
    title: string,
    description: string
}