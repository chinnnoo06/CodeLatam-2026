import { TimeToCompleteStudies } from "../enums/candidate.enum"

export type RegisterCandidateDto = {
    name: string,
    surname: string,
    userName: string,
    aboutMe: string,
    password: string,
    email: string,
    dateOfBirth: string,
    address: string,
    githubUrl?: string,
    portfolioUrl?: string,
    sexId: number,
    stateId: number,
    workingMethodId: number,
    workdayTypeId: number,
    universityId: number,
    timeToCompleteStudies?: TimeToCompleteStudies,
    technologiesSkills: number[]
}

export type RegisterCompanyDto = {
    name: string,
    userName: string,
    description: string,
    password: string,
    email: string,
    creationDate: string,
    webSiteUrl?: string,
    sectorId: number,
    companySizeId: number,
    rfc: string
}

export type RegisterAdminDto = {
    name: string,
    userName: string,
    surname: string,
    password: string,
    email: string,
    employerNumber: string
}

export type LoginDto = {
    email: string,
    password: string
}

export type SaveNewPasswordDto = {
    token: string,
    newPassword: string
}