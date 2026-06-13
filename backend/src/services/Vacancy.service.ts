import db from "../config/db";

import { applicationChatRepository } from "../repositories/ApplicationChat.repository";
import { candidateRepository } from "../repositories/Candidate.repository";
import { companyRepository } from "../repositories/Company.repository";
import { userRepository } from "../repositories/User.repository";
import { vacancyApplicationRepository } from "../repositories/VacancyApplication.repository";
import { vacancyRepository } from "../repositories/Vacancy.repository";

import Candidate from "../models/Candidate";
import Company from "../models/Company";
import FavoriteVacancy from "../models/FavoriteVacancy";
import Vacancy from "../models/Vacancy";
import VacancyApplication from "../models/VacancyApplication";

import { SimpleStatus } from "../types/enums/commom.enum";
import { UserRole } from "../types/enums/user.enum";
import { VacancyApplicationStatus } from "../types/enums/vacancy.enum";
import { UserPayload } from "../types/user/user.type";
import { UpdateVacancyLimitDateDto, UpdateVacancyStatusDto, VacancyDto } from "../types/vacancy/vacancy.dto";

import { HttpError } from "../utils/error";
import { VacancyInListCandidate } from "../types/vacancy/vacancy.type";
import {ApplicationChatPreviewQuery, ApplicationPreview } from "../types/vacancy/vacancyApplication/vacancyApplication.type";

export class VacancyService {

    static getDataForCandidateInVacanciesList = async (candidateId: Candidate['id'] | undefined, vacancies: Vacancy[]): Promise<VacancyInListCandidate[]> => {
        const today = new Date().toISOString().split("T")[0];

        if (!candidateId) {
            return vacancies.map(v => ({
                id: v.id,
                publicId: v.publicId,
                title: v.title,
                limitDate: v.limitDate,
                isPaused: v.isPaused,
                createdAt: v.createdAt,
                company: v.company,
                state: v.state,
                workingMethod: v.workingMethod,
                workdayType: v.workdayType,
                isFavorite: null,
                applicationStatus: null,
                isExpired: v.limitDate < today,
            }))
        }

        const vacancyIds = vacancies.map(v => v.id)

        const [
            favoriteRecords,
            applicationRecords
        ] = await Promise.all([
            vacancyRepository.findFavoriteVacancies(candidateId, vacancyIds),
            vacancyApplicationRepository.findApplications(candidateId, vacancyIds),
        ])

        const favoriteSet = new Set<Vacancy['id']>(
            favoriteRecords.map(f => f.vacancyId) ?? []
        )

        const applicationMap = new Map<Vacancy['id'], VacancyApplicationStatus>(
            applicationRecords.map(
                (a): [Vacancy['id'], VacancyApplicationStatus] => [
                    a.vacancyId,
                    a.status
                ]
            ) ?? []
        )

        const result = vacancies.map(v => ({
            id: v.id,
            publicId: v.publicId,
            title: v.title,
            limitDate: v.limitDate,
            isPaused: v.isPaused,
            createdAt: v.createdAt,
            company: v.company,
            state: v.state,
            workingMethod: v.workingMethod,
            workdayType: v.workdayType,
            isFavorite: favoriteSet.has(v.id),
            applicationStatus: applicationMap.get(v.id) ?? null,
            isExpired: v.limitDate < today

        }))

        return result
    }

    static createVacancyService = async (data: VacancyDto, companyId: Company['id']) => {
        const t = await db.transaction()

        try {
            const vacancy = await vacancyRepository.createVacancy({
                ...data,
                limitDate: data.limitDate,
                companyId
            }, t)

            await vacancyRepository.addTechnologiesRequired(vacancy.id, data.technologiesRequired, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static getVacancyService = async (user: UserPayload, vacancyId: Vacancy['id']) => {
        let companyId: Company['id'] | undefined = undefined
        let candidateId: Candidate['id'] | undefined = undefined

        if (user.role === UserRole.COMPANY) {
            const company = await companyRepository.findByUserId(user.id)

            if (!company) throw new HttpError(404, "No existe la empresa del perfil")

            companyId = company.id
        }

        if (user.role === UserRole.CANDIDATE) {
            const candidate = await candidateRepository.findByUserId(user.id)

            if (!candidate) throw new HttpError(404, "No existe el candidato que esta consultado la vacante")

            candidateId = candidate.id
        }

        const vacancy = await vacancyRepository.getFullVacancy(vacancyId)

        if (!vacancy) throw new HttpError(404, "La vacante no existe")

        if (!vacancy.company) throw new HttpError(500, "La vacante no tiene empresa asociada")

        const today = new Date().toISOString().split("T")[0];
        const isAuthor = companyId ? vacancy.company.id === companyId : null

        const [
            favoriteRecord,
            applicationRecord,
            applicationCount,
            technologiesRequired
        ] = await Promise.all([
            candidateId
                ? vacancyRepository.findFavoriteVacancy(candidateId, vacancyId)
                : null,

            candidateId
                ? vacancyApplicationRepository.findApplication(candidateId, vacancyId)
                : null,

            user.role === UserRole.COMPANY && isAuthor
                ? vacancyApplicationRepository.getApplicationsCount(vacancyId)
                : null,

            vacancyRepository.getTechnologiesRequired(vacancyId)
        ])

        const isFavorite = candidateId ? !!favoriteRecord : null

        let application: ApplicationPreview | null = null

        if (applicationRecord) {
            let chatPreview: ApplicationChatPreviewQuery | null = null

            if (applicationRecord.status === VacancyApplicationStatus.ACCEPTED) {
                chatPreview = await applicationChatRepository.findChatPreviewByApplicationId(applicationRecord.id, user.id)

                if (!chatPreview) throw new HttpError(409, "Inconsistencia: la postulación aceptada no tiene chat")
            }

            application = {
                id: applicationRecord.id,
                status: applicationRecord.status,
                chatPreview
            }
        }

        return {
            ...vacancy.toJSON(),
            isAuthor,
            isFavorite,
            application,
            isExpired: vacancy.limitDate < today,
            applicationCount,
            technologiesRequired
        }
    }

    static deleteVacancyService = async (vacancy: Vacancy) => {
        const applicationsCount = await vacancyApplicationRepository.getApplicationsCount(vacancy.id)

        if (applicationsCount > 0) {
            throw new HttpError(400, 'No puedes eliminar vacantes con postulaciones')
        }

        await vacancy.destroy()
    }

    static updateVacancyStatusService = async (data: UpdateVacancyStatusDto, vacancy: Vacancy) => {
        vacancy.isPaused = data.isPaused

        await vacancy.save()
    }

    static updateVacancyLimitDateService = async (data: UpdateVacancyLimitDateDto, vacancy: Vacancy) => {
        vacancy.limitDate = data.limitDate

        await vacancy.save()
    }

    static getFavoriteVacanciesService = async (candidateId: FavoriteVacancy['candidateId'], cursor: number | null, limit: number) => {
        const vacanciesList = await vacancyRepository.getFavoriteVacancies(candidateId, limit + 1, cursor)

        const hasMore = vacanciesList.length > limit;

        const slicedVacancies = vacanciesList.slice(0, limit);

        const lastVacancy = slicedVacancies[slicedVacancies.length - 1]

        const favoriteVacancy = lastVacancy?.favoriteVacancies?.[0]

        const nextCursor: number | null = hasMore && favoriteVacancy ? favoriteVacancy.id : null

        const mappedVacancies = await this.getDataForCandidateInVacanciesList(candidateId, slicedVacancies)

        return {
            vacancies: mappedVacancies,
            hasMore,
            nextCursor
        };
    }

    static addToFavoriteVacanciesService = async (candidateId: FavoriteVacancy['candidateId'], vacancyId: FavoriteVacancy['vacancyId']) => {
        await vacancyRepository.createFavoriteVacancy({
            candidateId,
            vacancyId
        })
    }

    static removeFromFavoriteVacanciesService = async (favoriteVacancy: FavoriteVacancy) => {
        await favoriteVacancy.destroy()
    }

    static getAppliedVacanciesService = async (candidateId: VacancyApplication['candidateId'], cursor: number | null, limit: number, status?: VacancyApplicationStatus) => {
        const vacanciesList = await vacancyRepository.getAppliedVacancies(candidateId, limit + 1, cursor, status)

        const hasMore = vacanciesList.length > limit;

        const slicedVacancies = vacanciesList.slice(0, limit);

        const lastVacancy = slicedVacancies[slicedVacancies.length - 1]

        const appliedVacancy = lastVacancy?.applications?.[0]

        const nextCursor: number | null = hasMore && appliedVacancy ? appliedVacancy.id : null

        const mappedVacancies = await this.getDataForCandidateInVacanciesList(candidateId, slicedVacancies)

        return {
            vacancies: mappedVacancies,
            hasMore,
            nextCursor
        };
    }

    static getCompanyProfileVacanciesService = async (user: UserPayload, targetCompanyPublicId: string, cursor: number | null, limit: number, status?: SimpleStatus) => {
        let candidateId: Candidate['id'] | undefined = undefined

        if (user.role === UserRole.CANDIDATE) {
            const candidate = await candidateRepository.findByUserId(user.id)

            if (!candidate) throw new HttpError(404, "No existe el candidato que esta consultado la vacante")

            candidateId = candidate.id
        }

        const targetUser = await userRepository.findByPublicId(targetCompanyPublicId)

        if (!targetUser || targetUser.role !== UserRole.COMPANY) throw new HttpError(404, "No existe la empresa del perfil")

        const targetCompany = await companyRepository.findByUserId(targetUser.id)

        if (!targetCompany) throw new HttpError(404, "No existe la empresa del perfil")

        const realStatus = targetCompany.userId === user.id ? status : SimpleStatus.ACTIVE

        const vacanciesList = await vacancyRepository.getCompanyProfileVacancies(targetCompany.id, limit + 1, cursor, realStatus)

        const hasMore = vacanciesList.length > limit;

        const slicedVacancies = vacanciesList.slice(0, limit);

        const nextCursor: number | null = hasMore ? slicedVacancies[slicedVacancies.length - 1].id : null

        const mappedVacancies = await this.getDataForCandidateInVacanciesList(candidateId, slicedVacancies)

        return {
            vacancies: mappedVacancies,
            hasMore,
            nextCursor
        };
    }
}