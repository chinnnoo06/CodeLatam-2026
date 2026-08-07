import db from "../../config/db";
import ApplicationChat from "../../models/vacancy/vacancyApplication/applicationChat/ApplicationChat";
import ApplicationMessage from "../../models/vacancy/vacancyApplication/applicationChat/ApplicationMessage";
import { applicationChatRepository } from "../../repositories/vacancy/ApplicationChat.repository";
import { UserPayload } from "../../types/user/user.type";
import { UpdateSimpleStatusDto } from "../../types/common/common.dto";
import { MessageDto } from "../../types/common/common.dto";
import Vacancy from "../../models/vacancy/Vacancy";
import VacancyApplication from "../../models/vacancy/vacancyApplication/VacancyApplication";
import { VacancyApplicationStatus } from "../../types/enums/vacancy.enum";
import { HttpError } from "../../utils/error";
import { vacancyApplicationRepository } from "../../repositories/vacancy/VacancyApplication.repository";
import { companyRepository } from "../../repositories/user/Company.repository";
import { candidateRepository } from "../../repositories/user/candidate/Candidate.repository";
import { NotificationService } from "../social/notification/Notification.service";

export class ApplicationChatService {

    static getChatPreview = async (application: VacancyApplication, userId: UserPayload['id']) => {
        if (application.status !== VacancyApplicationStatus.ACCEPTED) {
            throw new HttpError(400, 'El estatús de la postulación no es correcto')
        }

        const chatPreview = await applicationChatRepository.getChatPreviewByApplicationIdQuery(application.id, userId)

        if (!chatPreview) throw new HttpError(409, "Inconsistencia: la postulación aceptada no tiene chat")

        return chatPreview
    }

    static getChatPreviews = async (vacancyId: Vacancy['id'], userId: UserPayload['id'], applicationIds: VacancyApplication['id'][]) => {
        const validApplications = await vacancyApplicationRepository.getAcceptedApplicationIdsByVacancy(vacancyId, applicationIds)

        if (validApplications.length !== applicationIds.length) {
            throw new HttpError(400, "Una o más applications no pertenecen a esta vacante o no están aceptadas");
        }

        const chatPreviews = await applicationChatRepository.getChatPreviewsByApplicationIdsQuery(applicationIds, userId)

        return chatPreviews
    }

    static getChatMessages = async (applicationChatId: ApplicationChat['id'], userId: UserPayload['id'], cursor: number | null, limit: number) => {
        await applicationChatRepository.setMessagesAsRead(applicationChatId, userId)

        const messagesList = await applicationChatRepository.getMessagesListFromChatQuery(applicationChatId, limit + 1, cursor)

        const hasMore = messagesList.length > limit;

        const slicedMessages = messagesList.slice(0, limit);

        const nextCursor: number | null = hasMore ? slicedMessages[slicedMessages.length - 1].id : null

        const mappedMessages = slicedMessages.map(message => ({
            ...message.toJSON(),
            isAuthor: message.senderId === userId,
        }))

        return {
            messages: mappedMessages,
            hasMore,
            nextCursor
        };
    }

    static handleChatStatus = async (applicationChat: ApplicationChat, data: UpdateSimpleStatusDto) => {
        applicationChat.status = data.status

        await applicationChat.save()
    }

    static sendMessage = async (applicationChat: ApplicationChat, vacancy: Vacancy, vacancyApplication: VacancyApplication, senderUserId: UserPayload['id'], senderRole: UserPayload['role'], data: MessageDto) => {
        const t = await db.transaction()

        try {
            await applicationChatRepository.createMessage({
                applicationChatId: applicationChat.id,
                senderId: senderUserId,
                content: data.content
            }, t)

            let recipientId: number

            if (senderRole === 'candidate') {
                const company = await companyRepository.findById(vacancy.companyId, t)

                if (!company) throw new HttpError(500, "Error desconocido, no hay empresa asociada a la vacante")

                recipientId = company.userId
            } else {
                const candidate = await candidateRepository.findById(vacancyApplication.candidateId, t)

                if (!candidate) throw new HttpError(500, "Error desconocido, no hay candidato asociado a la postulación")

                recipientId = candidate.userId
            }

            await NotificationService.notifyNewApplicationMessage(senderUserId, recipientId, vacancyApplication.id, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static deleteMessage = async (applicationMessage: ApplicationMessage) => {
        await applicationMessage.destroy()
    }

}
