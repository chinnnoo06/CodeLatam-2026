import db from "../../config/db"
import SocialChat from "../../models/social/socialChat/SocialChat"
import SocialMessage from "../../models/social/socialChat/SocialMessage"
import { socialChatRepository } from "../../repositories/social/SocialChat.repository"
import { MessageDto } from "../../types/common/common.dto"
import { UserPayload } from "../../types/user/user.type"
import { HttpError } from "../../utils/error"
import { NotificationService } from "./notification/Notification.service"

export class SocialChatService {
    /*
    MVP (ahora) → Polling lista completa + sin paginación
    v2 → WebSockets (updates en vivo, elimina polling)
    v3 → Paginación lista de chats (materializar lastMessageAt + cursor)
    */

    static getUnreadCount = async (userId: UserPayload['id']) => {
        const count = await socialChatRepository.countUnreadChats(userId)

        return { count }
    }

    static getChatList = async (userId: UserPayload['id'], search?: string) => {

        const normalizedSearch = search?.trim() || "";

        const chatsList = await socialChatRepository.getSocialChatsListQuery(userId, normalizedSearch)

        const mappedChats = chatsList.map(chat => ({
            id: chat.id,
            otherUser: chat.firstUser.id === userId ? chat.secondUser : chat.firstUser,
            lastMessage: chat.socialMessages?.[0] ? {
                content: chat.socialMessages[0].content,
                isRead: chat.socialMessages[0].isRead,
                isAuthor: chat.socialMessages[0].senderId === userId,
                createdAt: chat.socialMessages[0].createdAt
            } : null
        }))

        return mappedChats;
    }

    static findOrCreate = async (userAuthId: UserPayload['id'], targetSocialChatUserId: UserPayload['id']) => {
        const [firstId, secondId] = [userAuthId, targetSocialChatUserId].sort((a, b) => a - b)

        const [chatFound, created] = await socialChatRepository.findOrCreate(firstId, secondId)

        const socialChat = await socialChatRepository.getSocialChatQuery(chatFound.id)

        if (!socialChat) {
            throw new HttpError(500, "No se pudo recuperar el chat recién creado")
        }

        const otherUser = socialChat.firstUser.id === userAuthId ? socialChat.secondUser : socialChat.firstUser

        return {
            created,
            data: {
                id: socialChat.id,
                otherUser
            }
        }
    }

    static deleteChat = async (socialChat: SocialChat, userId: UserPayload['id']) => {
        const isFirstUser = socialChat.firstUserId === userId

        const otherUserDeleted = isFirstUser ? socialChat.deletedBySecondUser : socialChat.deletedByFirstUser

        // Si el otro usuario ya lo había eliminado, ambos lo eliminaron: se borra físicamente
        if (otherUserDeleted) {
            await socialChat.destroy()
            return
        }

        // Eliminación virtual: se marca la bandera del usuario y se guarda la fecha
        const now = new Date()

        if (isFirstUser) {
            await socialChat.update({ deletedByFirstUser: true, deletedByFirstUserAt: now })
        } else {
            await socialChat.update({ deletedBySecondUser: true, deletedBySecondUserAt: now })
        }
    }

    static getChatMessages = async (socialChat: SocialChat, userId: UserPayload['id'], cursor: number | null, limit: number) => {
        await socialChatRepository.setMessagesAsRead(socialChat.id, userId)

        const deletedAt = socialChat.firstUserId === userId ? socialChat.deletedByFirstUserAt : socialChat.deletedBySecondUserAt

        const messagesList = await socialChatRepository.getMessagesListFromChatQuery(socialChat.id, limit + 1, cursor, deletedAt)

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

    static sendMessage = async (socialChatId: SocialChat['id'], userId: UserPayload['id'], data: MessageDto) => {
        const t = await db.transaction()

        try {
            const freshChat = await socialChatRepository.lockChat(socialChatId, t)

            if (!freshChat) throw new HttpError(404, 'No existe el chat')

            await socialChatRepository.createMessage({
                socialChatId,
                senderId: userId,
                content: data.content
            }, t)

            const updates: Partial<{ hasMessages: boolean; deletedByFirstUser: boolean; deletedBySecondUser: boolean }> = {}

            if (!freshChat.hasMessages) {
                updates.hasMessages = true
            }

            // Si el destinatario había eliminado el chat, este "revive" para él
            // (se resetea la bandera) pero se conserva la fecha para filtrar mensajes antiguos.
            const isSenderFirstUser = freshChat.firstUserId === userId

            if (isSenderFirstUser && freshChat.deletedBySecondUser) {
                updates.deletedBySecondUser = false
            } else if (!isSenderFirstUser && freshChat.deletedByFirstUser) {
                updates.deletedByFirstUser = false
            }

            if (Object.keys(updates).length > 0) {
                await freshChat.update(updates, { transaction: t })
            }

            const recipientId = isSenderFirstUser ? freshChat.secondUserId : freshChat.firstUserId

            await NotificationService.notifyNewSocialMessage(userId, recipientId, socialChatId, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static deleteMessage = async (socialMessage: SocialMessage) => {
        const t = await db.transaction()

        try {
            const freshChat = await socialChatRepository.lockChat(socialMessage.socialChatId, t)

            if (!freshChat) throw new HttpError(404, 'No existe el chat')

            await socialMessage.destroy({ transaction: t })

            const remaining = await socialChatRepository.countChatMessages(socialMessage.socialChatId, t)

            if (remaining === 0) {
                await freshChat.update({ hasMessages: false }, { transaction: t })
            }

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

}