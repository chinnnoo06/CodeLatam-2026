import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useFormStatus } from "@/hooks/form/useFormStatus";
import { SocialChat, SocialChatMessage } from "@/schemas/social/socialChat/socialChat.schema";
import { addSocialChatMessage } from "@/actions/social/socialChat/add-social-chat-message.action";
import { ChatMessageForm } from "@/schemas/common/common.schema";
import { deleteSocialChatMessage } from "@/actions/social/socialChat/delete-social-chat-message.action";
import { deleteSocialChat } from "@/actions/social/socialChat/delete-social-chat.action";

export const useSocialChat = ({ chatId }: { chatId: SocialChat['id'] }) => {
    const queryClient = useQueryClient()

    const addMessageLoadingState = useFormStatus()
    const deleteMessageLoadingState = useFormStatus()
    const deleteChatLoadingState = useFormStatus()

    const [errorAddMessage, setErrorAddMessage] = useState<string | null>(null)

    const [successDeleteMessage, setSuccessDeleteMessage] = useState<string | null>(null)
    const [errorDeleteMessage, setErrorDeleteMessage] = useState<string | null>(null)

    const [successDeleteChat, setSuccessDeleteChat] = useState<string | null>(null)
    const [errorDeleteChat, setErrorDeleteChat] = useState<string | null>(null)

    const resetAndRefresh = async () => {
        await queryClient.invalidateQueries({ queryKey: ['socialChatMessages', chatId], })
        await queryClient.invalidateQueries({ queryKey: ['socialChatsList'] })
    }

    const handleAddMessage = async (data: ChatMessageForm) => {
        if (addMessageLoadingState.loading) return

        setErrorAddMessage(null)

        addMessageLoadingState.startLoading()

        const res = await addSocialChatMessage(chatId, data)

        addMessageLoadingState.stopLoading()

        if (res.error) {
            setErrorAddMessage(res.error)
            return res
        }

        await resetAndRefresh()
    }

    const handleDeleteMessage = async (messageId: SocialChatMessage['id']) => {
        if (deleteMessageLoadingState.loading) return

        setErrorDeleteMessage(null)
        setSuccessDeleteMessage(null)

        deleteMessageLoadingState.startLoading()

        const res = await deleteSocialChatMessage(chatId, messageId)

        deleteMessageLoadingState.stopLoading()

        if (res.error) return setErrorDeleteMessage(res.error)

        if (res.success) setSuccessDeleteMessage(res.success)

        await resetAndRefresh()
    }

    const handleDeleteChat = async () => {
        if (deleteChatLoadingState.loading) return

        setErrorDeleteChat(null)
        setSuccessDeleteChat(null)

        deleteChatLoadingState.startLoading()

        const res = await deleteSocialChat(chatId)

        deleteChatLoadingState.stopLoading()

        if (res.error) return setErrorDeleteChat(res.error)

        if (res.success) setSuccessDeleteChat(res.success)

        queryClient.removeQueries({ queryKey: ['socialChatMessages', chatId] })
        queryClient.removeQueries({ queryKey: ['socialChatMessagesLatest', chatId] })

        await queryClient.invalidateQueries({ queryKey: ['socialChatsList'] })
    }

    return {
        addMessage: {
            handleAddMessage,
            loading: addMessageLoadingState.loading,
            error: errorAddMessage
        },

        deleteMessage: {
            handleDeleteMessage,
            loading: deleteMessageLoadingState.loading,
            error: errorDeleteMessage,
            success: successDeleteMessage
        },

        deleteChat: {
            handleDeleteChat,
            loading: deleteChatLoadingState.loading,
            error: errorDeleteChat,
            success: successDeleteChat
        }
    }
}
