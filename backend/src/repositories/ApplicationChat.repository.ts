import { CreationAttributes, Op, Sequelize, Transaction } from "sequelize"
import ApplicationChat from "../models/ApplicationChat"
import ApplicationMessage from "../models/ApplicationMessage"
import { ApplicationChatPreviewQuery } from "../types/vacancy/vacancyApplication/vacancyApplication.type"

export const applicationChatRepository = {

    async createApplicationChat(data: CreationAttributes<ApplicationChat>, transaction?: Transaction) {
        return ApplicationChat.create(data, { transaction })
    },

    async findById(id: ApplicationChat['id']) {
        return ApplicationChat.findOne({ where: { id } })
    },

    async findByOne(vacancyApplicationId: ApplicationChat['vacancyApplicationId']) {
        return ApplicationChat.findOne({ where: { vacancyApplicationId } })
    },

    async findChatPreviewByApplicationId(vacancyApplicationId: ApplicationChat['vacancyApplicationId'], currentUserId: number): Promise<ApplicationChatPreviewQuery | null> {
        const chat = await ApplicationChat.findOne({
            where: {
                vacancyApplicationId
            }
        })

        if (!chat) return null

        const unreadMessage = await ApplicationMessage.findOne({
            where: {
                applicationChatId: chat.id,
                isRead: false,
                senderId: {
                    [Op.ne]: currentUserId
                }
            }
        })

        return {
            id: chat.id,
            status: chat.status,
            vacancyApplicationId: chat.vacancyApplicationId,
            hasUnreadMessages: !!unreadMessage
        }
    },

    async getChatPreviewsByApplicationIds(vacancyApplicationIds: number[], currentUserId: number): Promise<ApplicationChatPreviewQuery[]> {

        const chats = await ApplicationChat.findAll({
            where: {
                vacancyApplicationId: {
                    [Op.in]: vacancyApplicationIds
                }
            }
        })

        if (chats.length === 0) return []

        const chatIds = chats.map(chat => chat.id)

        const unreadMessages = await ApplicationMessage.findAll({
            where: {
                applicationChatId: {
                    [Op.in]: chatIds
                },
                isRead: false,
                senderId: {
                    [Op.ne]: currentUserId
                }
            },
            attributes: ["applicationChatId"],
            group: ["applicationChatId"],
            raw: true
        }) as Array<{ applicationChatId: number }>

        const unreadSet = new Set(
            unreadMessages.map(m => m.applicationChatId)
        )

        const result: ApplicationChatPreviewQuery[] = []

        for (const chat of chats) {
            result.push({
                id: chat.id,
                status: chat.status,
                vacancyApplicationId: chat.vacancyApplicationId,
                hasUnreadMessages: unreadSet.has(chat.id)
            })
        }

        return result
    },

    async createMessage(data: CreationAttributes<ApplicationMessage>, transaction?: Transaction) {
        return ApplicationMessage.create(data, { transaction })
    },

    async findMessageById(id: ApplicationMessage['id']) {
        return ApplicationMessage.findOne({ where: { id } })
    },

    async getMessagesListFromChat(applicationChatId: ApplicationChat['id'], limit: number, cursor: number | null) {
        return ApplicationMessage.findAll({
            where: {
                applicationChatId,
                ...(cursor !== null && {
                    id: {
                        [Op.lt]: cursor
                    }
                })
            },
            limit,
            order: [["id", "DESC"]],
            attributes: {
                exclude: [
                    "updatedAt"
                ]
            },
        })
    },

    async setMessagesAsRead(applicationChatId: ApplicationChat['id'], userId: ApplicationMessage['senderId']) {
        return ApplicationMessage.update(
            {
                isRead: true
            },
            {
                where: {
                    applicationChatId,
                    isRead: false,
                    senderId: {
                        [Op.ne]: userId
                    }
                }
            }
        )
    }

}
