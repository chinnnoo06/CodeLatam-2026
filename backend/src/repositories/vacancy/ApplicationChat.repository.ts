import { CreationAttributes, Op, Sequelize, Transaction } from "sequelize"
import ApplicationChat from "../../models/vacancy/vacancyApplication/applicationChat/ApplicationChat"
import ApplicationMessage from "../../models/vacancy/vacancyApplication/applicationChat/ApplicationMessage"
import { ApplicationChatPreviewQuery } from "../../types/vacancy/vacancyApplication/applicationChat/applicationChat.type"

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

    async getChatPreviewByApplicationIdQuery(vacancyApplicationId: ApplicationChat['vacancyApplicationId'], currentUserId: number): Promise<ApplicationChatPreviewQuery | null> {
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

    async getChatPreviewsByApplicationIdsQuery(vacancyApplicationIds: number[], currentUserId: number): Promise<ApplicationChatPreviewQuery[]> {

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

    async getMessagesListFromChatQuery(applicationChatId: ApplicationChat['id'], limit: number, cursor: number | null) {  //type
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

    // Para el outbox de emails: ¿el destinatario aún tiene mensajes sin leer en el chat de esta postulación?
    // El chat es 1:1 con la postulación, así que filtramos por vacancyApplicationId vía el join.
    async countUnreadMessagesByApplicationForUser(vacancyApplicationId: ApplicationChat['vacancyApplicationId'], userId: ApplicationMessage['senderId']) {
        return ApplicationMessage.count({
            where: {
                isRead: false,
                senderId: { [Op.ne]: userId }
            },
            include: [{ model: ApplicationChat, where: { vacancyApplicationId }, attributes: [], required: true }]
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
