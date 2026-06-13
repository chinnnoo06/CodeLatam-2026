import ApplicationChat from "../models/ApplicationChat";
import ApplicationMessage from "../models/ApplicationMessage";
import { applicationChatRepository } from "../repositories/ApplicationChat.repository";
import { UserPayload } from "../types/user/user.type";
import { UpdateSimpleStatusDto } from "../types/common/common.dto";
import { MessageDto } from "../types/chat/chat.dto";
import Vacancy from "../models/Vacancy";
import VacancyApplication from "../models/VacancyApplication";
import { VacancyApplicationStatus } from "../types/enums/vacancy.enum";
import { HttpError } from "../utils/error";
import { vacancyApplicationRepository } from "../repositories/VacancyApplication.repository";

export class ApplicationChatService {

    static getChatPreviewService = async (application: VacancyApplication, userId: UserPayload['id']) => {
        if (application.status !== VacancyApplicationStatus.ACCEPTED) {
            throw new HttpError(400, 'El estatús de la postulación no es correcto')
        }

        const chatPreview = await applicationChatRepository.findChatPreviewByApplicationId(application.id, userId)

        if (!chatPreview) throw new HttpError(409, "Inconsistencia: la postulación aceptada no tiene chat")

        return chatPreview
    }

    static getChatPreviewsService = async (vacancyId: Vacancy['id'], userId: UserPayload['id'], applicationIds: VacancyApplication['id'][]) => {
        const validApplications = await vacancyApplicationRepository.getAcceptedApplicationIdsByVacancy(vacancyId, applicationIds)

        if (validApplications.length !== applicationIds.length) {
            throw new HttpError(400, "Una o más applications no pertenecen a esta vacante o no están aceptadas");
        }

        const chatPreviews = await applicationChatRepository.getChatPreviewsByApplicationIds(applicationIds, userId)

        return chatPreviews
    }

    static getApplicationChatMessagesService = async (applicationChatId: ApplicationChat['id'], userId: UserPayload['id'], cursor: number | null, limit: number) => {
        await applicationChatRepository.setMessagesAsRead(applicationChatId, userId)

        const messagesList = await applicationChatRepository.getMessagesListFromChat(applicationChatId, limit + 1, cursor)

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

    static handleChatStatusService = async (applicationChat: ApplicationChat, data: UpdateSimpleStatusDto) => {
        applicationChat.status = data.status

        await applicationChat.save()
    }

    static sendMessageService = async (applicationChatId: ApplicationChat['id'], userId: UserPayload['id'], data: MessageDto) => {
        await applicationChatRepository.createMessage({
            applicationChatId,
            senderId: userId,
            content: data.content
        })
    }

    static deleteMessageService = async (applicationMessage: ApplicationMessage) => {
        await applicationMessage.destroy()
    }

}