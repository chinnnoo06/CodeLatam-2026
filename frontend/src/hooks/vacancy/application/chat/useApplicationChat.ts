import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { deleteVacancy } from "@/actions/vacancy/delete-vacancy.action";
import { Company } from "@/schemas/company/company.schema";
import { Vacancy } from "@/schemas/vacancy/vacancy.schema";
import { useFormStatus } from "@/hooks/form/useFormStatus";
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema";
import { ApplicationChatMessage, ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema";
import { ApplicationChatMessageForm } from "@/schemas/vacancy/application/chat/applicationChat.form.schema";
import { addApplicationChatMessage } from "@/actions/vacancy/application/chat/add-application-chat-message.action";
import { deleteApplicationChatMessage } from "@/actions/vacancy/application/chat/delete-application-chat-message.action";
import { toggleApplicationChatStatus } from "@/actions/vacancy/application/chat/toggle-application-chat-status.action";

type useApplicationChatParams = {
    vacancyPublicId: Company['user']['publicId'],
    applicationId: VacancyApplication['id'],
    chatId: ApplicationChatPreview['id']
}

export const useApplicationChat = ({ vacancyPublicId, applicationId, chatId }: useApplicationChatParams) => {
    const queryClient = useQueryClient()

    const addMessageLoadingState = useFormStatus()
    const deleteMessageLoadingState = useFormStatus()
    const handleChatStatusLoadingState = useFormStatus()

    const [errorAddMessage, setErrorAddMessage] = useState<string | null>(null)
    const [errorDeleteMessage, setErrorDeleteMessage] = useState<string | null>(null)
    const [errorHandleChatStatus, setErrorHandleChatStatus] = useState<string | null>(null)

    const resetAndRefresh = async () => {
        await queryClient.invalidateQueries({
            queryKey: ['applicationChatMessages', chatId],
        })
    }

    const handleAddMessage = async (data: ApplicationChatMessageForm) => {
        setErrorAddMessage(null)

        addMessageLoadingState.startLoading()

        const res = await addApplicationChatMessage(vacancyPublicId, applicationId, chatId, data)

        addMessageLoadingState.stopLoading()

        if (res.error) {
            setErrorAddMessage(res.error)
            return res
        }

        await resetAndRefresh()
    }

    const handleDeleteMessage = async (messageId: ApplicationChatMessage['id']) => {
        setErrorDeleteMessage(null)

        deleteMessageLoadingState.startLoading()

        const res = await deleteApplicationChatMessage(vacancyPublicId, applicationId, chatId, messageId)

        deleteMessageLoadingState.stopLoading()

        if (res.error) return setErrorDeleteMessage(res.error)

        await resetAndRefresh()
    }

    const handleChatStatus = async (currentStatus: ApplicationChatPreview['status']) => {
        setErrorHandleChatStatus(null)

        handleChatStatusLoadingState.startLoading()

        const nextStatus = currentStatus === "active" ? "inactive" : "active"

        const res = await toggleApplicationChatStatus(vacancyPublicId, applicationId, chatId, nextStatus)

        handleChatStatusLoadingState.stopLoading()

        if (res.error) return setErrorHandleChatStatus(res.error)

        queryClient.setQueriesData<ApplicationChatPreview[]>(
            { queryKey: ['chatPreviews', vacancyPublicId] },
            (old) => {
                if (!old?.some(item => item.vacancyApplicationId === applicationId)) return old

                return old.map(item =>
                    item.vacancyApplicationId === applicationId
                        ? { ...item, status: nextStatus }
                        : item
                )
            }
        )
    }

    return {
        addMessage: {
            handleAddMessage,
            loading: addMessageLoadingState.loading,
            error: errorAddMessage,
        },

        deleteMessage: {
            handleDeleteMessage,
            loading: deleteMessageLoadingState.loading,
            error: errorDeleteMessage,
        },

        handleStatus: {
            handleChatStatus,
            loading: handleChatStatusLoadingState.loading,
            error: errorHandleChatStatus
        }
    }
}
