import db from "../../config/db";

import { applicationChatRepository } from "../../repositories/vacancy/ApplicationChat.repository";
import { candidateRepository } from "../../repositories/user/candidate/Candidate.repository";
import { companyRepository } from "../../repositories/user/Company.repository";
import { userRepository } from "../../repositories/user/User.repository";
import { vacancyApplicationRepository } from "../../repositories/vacancy/VacancyApplication.repository";
import { vacancyRepository } from "../../repositories/vacancy/Vacancy.repository";

import Candidate from "../../models/user/candidate/Candidate";
import Company from "../../models/user/Company";
import FavoriteVacancy from "../../models/vacancy/FavoriteVacancy";
import Vacancy from "../../models/vacancy/Vacancy";
import VacancyApplication from "../../models/vacancy/vacancyApplication/VacancyApplication";

import { SimpleStatus } from "../../types/enums/commom.enum";
import { UserRole } from "../../types/enums/user.enum";
import { VacancyApplicationStatus } from "../../types/enums/vacancy.enum";
import { UserPayload } from "../../types/user/user.type";
import { UpdateVacancyLimitDateDto, UpdateVacancyStatusDto, VacancyDto } from "../../types/vacancy/vacancy.dto";

import { HttpError } from "../../utils/error";
import { SearchVacanciesFilters, VacancyInListCandidate, VacancyRecommendationFilters } from "../../types/vacancy/vacancy.type";
import { ApplicationChatPreviewQuery } from "../../types/vacancy/vacancyApplication/applicationChat/applicationChat.type";
import { ApplicationPreview } from "../../types/vacancy/vacancyApplication/vacancyApplication.type";
import { NotificationService } from "../social/notification/Notification.service";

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

    static createVacancy = async (data: VacancyDto, company: Company) => {
        const t = await db.transaction()

        try {
            const vacancy = await vacancyRepository.createVacancy({
                ...data,
                limitDate: data.limitDate,
                companyId: company.id
            }, t)

            await vacancyRepository.addTechnologiesRequired(vacancy.id, data.technologiesRequired, t)

            await NotificationService.notifyFollowersOnNewVacancy(company.userId, vacancy.id, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static getVacancy = async (user: UserPayload, vacancyId: Vacancy['id']) => {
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

        const vacancy = await vacancyRepository.getFullVacancyQuery(vacancyId)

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
                chatPreview = await applicationChatRepository.getChatPreviewByApplicationIdQuery(applicationRecord.id, user.id)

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

    static deleteVacancy = async (vacancy: Vacancy) => {
        const applicationsCount = await vacancyApplicationRepository.getApplicationsCount(vacancy.id)

        if (applicationsCount > 0) {
            throw new HttpError(400, 'No puedes eliminar vacantes con postulaciones')
        }

        await vacancy.destroy()
    }

    static updateVacancyStatus = async (data: UpdateVacancyStatusDto, vacancy: Vacancy) => {
        vacancy.isPaused = data.isPaused

        await vacancy.save()
    }

    static updateVacancyLimitDate = async (data: UpdateVacancyLimitDateDto, vacancy: Vacancy) => {
        vacancy.limitDate = data.limitDate

        await vacancy.save()
    }

    static getFavoriteVacancies = async (candidateId: FavoriteVacancy['candidateId'], cursor: number | null, limit: number) => {
        const vacanciesList = await vacancyRepository.getFavoriteVacanciesQuery(candidateId, limit + 1, cursor)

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

    static addToFavoriteVacancies = async (candidateId: FavoriteVacancy['candidateId'], vacancyId: FavoriteVacancy['vacancyId']) => {
        await vacancyRepository.createFavoriteVacancy({
            candidateId,
            vacancyId
        })
    }

    static removeFromFavoriteVacancies = async (favoriteVacancy: FavoriteVacancy) => {
        await favoriteVacancy.destroy()
    }

    static getAppliedVacancies = async (candidateId: VacancyApplication['candidateId'], cursor: number | null, limit: number, status?: VacancyApplicationStatus) => {
        const vacanciesList = await vacancyRepository.getAppliedVacanciesQuery(candidateId, limit + 1, cursor, status)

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

    static getCompanyProfileVacancies = async (user: UserPayload, targetCompanyPublicId: string, cursor: number | null, limit: number, status?: SimpleStatus) => {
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

        const vacanciesList = await vacancyRepository.getCompanyProfileVacanciesQuery(targetCompany.id, limit + 1, cursor, realStatus)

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

    static getRecommendedVacancies = async (candidate: Candidate, limit: number, page: number) => {
        const userStateId = candidate.stateId
        const userWorkingMethodId = candidate.workingMethodId
        const userWorkdayTypeId = candidate.workdayTypeId

        const IN_PERSON = 1, REMOTE = 2, HYBRID = 3
        const PART_TIME = 1, FULL_TIME = 2, NO_PREFERENCE = 3

        let allowedMethods: number[]        // modalidades de vacante aceptables
        let requiredStateId: number | null  // si es número, el repo filtra por estado; si es null, no

        switch (userWorkingMethodId) {
            case IN_PERSON:
                allowedMethods = [IN_PERSON]
                requiredStateId = userStateId    // presencial: mismo estado obligatorio
                break
            case REMOTE:
                allowedMethods = [REMOTE]
                requiredStateId = null           // remoto: cualquier estado
                break
            case HYBRID:
                allowedMethods = [IN_PERSON, REMOTE, HYBRID]
                requiredStateId = null           // híbrido: no filtra estado (lo maneja el score)
                break
            default:
                allowedMethods = [IN_PERSON, REMOTE, HYBRID]
                requiredStateId = null
        }

        let allowedWorkdayTypes: number[]   // jornadas de vacante aceptables

        switch (userWorkdayTypeId) {
            case PART_TIME:
                allowedWorkdayTypes = [PART_TIME]
                break
            case FULL_TIME:
                allowedWorkdayTypes = [FULL_TIME]
                break
            case NO_PREFERENCE:
                allowedWorkdayTypes = [PART_TIME, FULL_TIME, NO_PREFERENCE]
                break
            default:
                allowedWorkdayTypes = [PART_TIME, FULL_TIME, NO_PREFERENCE]
        }

        const technologiesSkillsIds = await candidateRepository.getTechnologiesSkillsIds(candidate.id)

        // esto es lo que le pasas al repo
        const filters: VacancyRecommendationFilters = {
            allowedMethods,
            requiredStateId,
            allowedWorkdayTypes,
            userStateId,
            technologiesSkillsIds
        }

        const offset = (page - 1) * limit

        const vacanciesList = await vacancyRepository.getRecommendedVacanciesQuery(filters, limit + 1, offset)

        const hasMore = vacanciesList.length > limit;

        const slicedVacancies = vacanciesList.slice(0, limit);

        const nextPage: number | null = hasMore ? page + 1 : null

        const mappedVacancies = await this.getDataForCandidateInVacanciesList(candidate.id, slicedVacancies)

        return {
            vacancies: mappedVacancies,
            hasMore,
            nextPage
        };
    }


    static searchVacancies = async (candidateId: Candidate['id'], filters: SearchVacanciesFilters, limit: number, page: number) => {
        const offset = (page - 1) * limit

        const vacanciesList = await vacancyRepository.searchVacanciesQuery(filters, limit + 1, offset)

        const hasMore = vacanciesList.length > limit;

        const slicedVacancies = vacanciesList.slice(0, limit);

        const nextPage: number | null = hasMore ? page + 1 : null

        const mappedVacancies = await this.getDataForCandidateInVacanciesList(candidateId, slicedVacancies)

        return {
            vacancies: mappedVacancies,
            hasMore,
            nextPage
        };
    }
}
