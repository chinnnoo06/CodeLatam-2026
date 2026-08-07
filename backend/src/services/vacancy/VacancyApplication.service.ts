import db from "../../config/db";
import Candidate from "../../models/user/candidate/Candidate";

import Company from "../../models/user/Company";
import Vacancy from "../../models/vacancy/Vacancy";
import VacancyApplication from "../../models/vacancy/vacancyApplication/VacancyApplication";
import { candidateRepository } from "../../repositories/user/candidate/Candidate.repository";
import { companyRepository } from "../../repositories/user/Company.repository";

import { applicationChatRepository } from "../../repositories/vacancy/ApplicationChat.repository";
import { vacancyApplicationRepository } from "../../repositories/vacancy/VacancyApplication.repository";

import { VacancyApplicationStatus } from "../../types/enums/vacancy.enum";
import { UserPayload } from "../../types/user/user.type";
import { UpdateVacancyApplicationStatusDto } from "../../types/vacancy/vacancyApplication/vacancyApplication.dto";

import { HttpError } from "../../utils/error";
import { NotificationService } from "../social/notification/Notification.service";

export class VacancyApplicationService {

    static getApplications = async (userId: UserPayload['id'], vacancyId: VacancyApplication['vacancyId'], cursor: number | null, limit: number, search?: string, status?: VacancyApplicationStatus) => {
        const normalizedSearch = search?.trim() || "";

        const applicationsList = await vacancyApplicationRepository.getApplicationsQuery(vacancyId, limit + 1, cursor, normalizedSearch, status)

        const hasMore = applicationsList.length > limit;

        const slicedApplications = applicationsList.slice(0, limit);

        const nextCursor: number | null = hasMore ? slicedApplications[slicedApplications.length - 1].id : null

        const applicationIds = slicedApplications.map(application => application.id)

        const chatPreviews = await applicationChatRepository.getChatPreviewsByApplicationIdsQuery(applicationIds, userId)

        const chatPreviewMap = new Map(
            chatPreviews.map(chat => [
                chat.vacancyApplicationId!,
                chat
            ])
        )

        const mappedApplications = slicedApplications.map(application => {
            const chatPreview = application.status === VacancyApplicationStatus.ACCEPTED
                ? chatPreviewMap.get(application.id) ?? null
                : null

            return {
                ...application,
                chatPreview: chatPreview
            }
        })

        return {
            applications: mappedApplications,
            hasMore,
            nextCursor
        };
    }

    static createApplication = async (candidate: Candidate, vacancy: Vacancy) => {
        const t = await db.transaction()

        try {
            const vacancyApplication = await vacancyApplicationRepository.createApplication({
                candidateId: candidate.id,
                vacancyId: vacancy.id
            }, t)

            const company = await companyRepository.findById(vacancy.companyId)

            if (!company) throw new HttpError(500, "Error desconocido, no hay empresa asociada a la vacante")

            await NotificationService.notifyCompanyOnNewApplication(candidate.userId, company.userId, vacancyApplication.id, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }

    }

    static updateApplicationStatus = async (data: UpdateVacancyApplicationStatusDto, vacancyApplication: VacancyApplication, companyUserId: Company['userId'], vacancyTittle: Vacancy['title']) => {
        if (data.status === vacancyApplication.status) return

        const t = await db.transaction()

        try {

            if (data.status === VacancyApplicationStatus.APPLIED) {
                throw new HttpError(400, 'No puedes regresar a aplicada')
            }

            if (data.status === VacancyApplicationStatus.REVIEWING) {
                if (vacancyApplication.status !== VacancyApplicationStatus.APPLIED) {
                    throw new HttpError(400, 'Solo puedes pasar a revisión desde aplicada')
                }
            }

            if (data.status === VacancyApplicationStatus.ACCEPTED || data.status === VacancyApplicationStatus.REJECTED) {
                if (vacancyApplication.status !== VacancyApplicationStatus.REVIEWING) {
                    throw new HttpError(400, 'Solo puedes aceptar o rechazar desde revisión')
                }
            }

            vacancyApplication.status = data.status
            await vacancyApplication.save({ transaction: t })

            if (data.status === VacancyApplicationStatus.ACCEPTED) {
                let chat = await applicationChatRepository.findByOne(vacancyApplication.id)

                if (!chat) {
                    chat = await applicationChatRepository.createApplicationChat({
                        vacancyApplicationId: vacancyApplication.id
                    }, t)
                }

                await applicationChatRepository.createMessage({
                    applicationChatId: chat.id,
                    senderId: companyUserId,
                    content: `Tu postulación a "${vacancyTittle}" fue aceptada. ¡Puedes iniciar la comunicación!`
                }, t)
            } else {
                // SI EXISTE CHAT Y NO ES ACCEPTED → LO BORRAS
                const chat = await applicationChatRepository.findByOne(vacancyApplication.id)

                if (chat) await chat.destroy({ transaction: t })
            }

            const candidate = await candidateRepository.findById(vacancyApplication.candidateId, t)

            if (!candidate) throw new HttpError(500, "Error desconocido, no hay candidato asociado a la postulación")

            await NotificationService.notifyCandidateOnApplicationStatusChange(companyUserId, candidate.userId, vacancyApplication.id, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

}
