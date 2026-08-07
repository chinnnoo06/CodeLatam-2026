import { CreationAttributes, Op, Order, Sequelize, Transaction } from "sequelize"
import User from "../../models/user/User"
import SocialChat from "../../models/social/socialChat/SocialChat"
import { UserPayload } from "../../types/user/user.type"
import { SocialChatPreviewQuery, SocialChatQuery } from "../../types/social/socialChat.type"
import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"
import SocialMessage from "../../models/social/socialChat/SocialMessage"
import { buildSocialChatSearchOrder } from "../../utils/db/buildSocialChatSearchOrder"
import { buildSocialChatSearchCondition } from "../../utils/db/buildSocialChatSearchCondition"

export const socialChatRepository = {

    async findById(id: SocialChat['id']) {
        return SocialChat.findOne({ where: { id } })
    },

    async findOrCreate(firstId: UserPayload['id'], secondId: UserPayload['id']) {
        return SocialChat.findOrCreate({
            where: { firstUserId: firstId, secondUserId: secondId }
        })
    },

    async getSocialChatQuery(chatId: SocialChat['id']): Promise<SocialChatQuery | null> {
        const chat = await SocialChat.findOne({
            where: { id: chatId },
            attributes: { exclude: ["firstUserId", "secondUserId", "createdAt", "updatedAt"] },
            include: [
                {
                    model: User,
                    as: 'firstUser',
                    attributes: ['id', 'publicId', 'userName', 'profilePhoto', "role", [
                        Sequelize.literal(`
                            CASE 
                                WHEN "firstUser"."role" = 'candidate' 
                                THEN "firstUser->candidate"."name" || ' ' || "firstUser->candidate"."surname"
                                WHEN "firstUser"."role" = 'company'
                                THEN "firstUser->company"."name"
                            END
                        `),
                        "name"
                    ]],
                    include: [
                        { model: Candidate, attributes: [] },
                        { model: Company, attributes: [] }
                    ]
                },
                {
                    model: User,
                    as: 'secondUser',
                    attributes: ['id', 'publicId', 'userName', 'profilePhoto', "role", [
                        Sequelize.literal(`
                            CASE 
                                WHEN "secondUser"."role" = 'candidate' 
                                THEN "secondUser->candidate"."name" || ' ' || "secondUser->candidate"."surname"
                                WHEN "secondUser"."role" = 'company'
                                THEN "secondUser->company"."name"
                            END
                        `),
                        "name"
                    ]],
                    include: [
                        { model: Candidate, attributes: [] },
                        { model: Company, attributes: [] }
                    ]
                }
            ]
        })

        if (!chat) return null

        return chat.get({ plain: true }) as unknown as SocialChatQuery
    },

    async getSocialChatsListQuery(userId: UserPayload['id'], search: string): Promise<SocialChatPreviewQuery[]> {

        const searchCondition = buildSocialChatSearchCondition(search, userId);

        const order: Order = [
            ...buildSocialChatSearchOrder(search, userId),
            [
                Sequelize.literal(`(
                    SELECT MAX("sm"."id")
                    FROM "SocialMessage" AS "sm"
                    WHERE "sm"."socialChatId" = "SocialChat"."id"
                )`),
                "DESC NULLS LAST"
            ],
            ["id", "DESC"]
        ];

        const chatList = await SocialChat.findAll({
            where: {
                [Op.and]: [
                    {
                        [Op.or]: [
                            { firstUserId: userId, deletedByFirstUser: false },
                            { secondUserId: userId, deletedBySecondUser: false }
                        ]
                    },
                    searchCondition
                ],
                ...(!search && { hasMessages: true }),
            },
            order,
            attributes: { exclude: ["firstUserId", "secondUserId", "createdAt", "updatedAt"] },
            include: [
                {
                    model: User,
                    as: 'firstUser',
                    attributes: ['id', 'publicId', 'userName', 'profilePhoto', "role", [
                        Sequelize.literal(`
                            CASE 
                                WHEN "firstUser"."role" = 'candidate' 
                                THEN "firstUser->candidate"."name" || ' ' || "firstUser->candidate"."surname"
                                WHEN "firstUser"."role" = 'company'
                                THEN "firstUser->company"."name"
                            END
                        `),
                        "name"
                    ]],
                    include: [
                        { model: Candidate, attributes: [] },
                        { model: Company, attributes: [] }
                    ]
                },
                {
                    model: User,
                    as: 'secondUser',
                    attributes: ['id', 'publicId', 'userName', 'profilePhoto', "role", [
                        Sequelize.literal(`
                            CASE 
                                WHEN "secondUser"."role" = 'candidate' 
                                THEN "secondUser->candidate"."name" || ' ' || "secondUser->candidate"."surname"
                                WHEN "secondUser"."role" = 'company'
                                THEN "secondUser->company"."name"
                            END
                        `),
                        "name"
                    ]],
                    include: [
                        { model: Candidate, attributes: [] },
                        { model: Company, attributes: [] }
                    ]
                },
                {
                    model: SocialMessage,
                    as: 'socialMessages',
                    attributes: ['content', 'isRead', 'senderId', 'createdAt'],
                    limit: 1,
                    order: [['id', 'DESC']],
                }
            ]
        })

        return chatList.map(chat => chat.get({ plain: true })) as unknown as SocialChatPreviewQuery[]
    },

    async lockChat(id: SocialChat['id'], t: Transaction) {
        return SocialChat.findOne({ where: { id }, lock: t.LOCK.UPDATE, transaction: t })
    },

    async createMessage(data: CreationAttributes<SocialMessage>, t: Transaction) {
        return SocialMessage.create(data, { transaction: t })
    },

    async findMessageById(id: SocialMessage['id']) {
        return SocialMessage.findOne({ where: { id } })
    },

    // repo
    async countChatMessages(socialChatId: SocialChat['id'], t: Transaction) {
        return SocialMessage.count({ where: { socialChatId }, transaction: t })
    },

    async getMessagesListFromChatQuery(socialChatId: SocialChat['id'], limit: number, cursor: number | null, deletedAt: Date | null) {  //type
        return SocialMessage.findAll({
            where: {
                socialChatId,
                ...(cursor !== null && {
                    id: {
                        [Op.lt]: cursor
                    }
                }),
                ...(deletedAt && {
                    createdAt: {
                        [Op.gt]: deletedAt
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

    async countUnreadChats(userId: UserPayload['id']) {
        return SocialChat.count({
            where: {
                [Op.or]: [
                    { firstUserId: userId, deletedByFirstUser: false },
                    { secondUserId: userId, deletedBySecondUser: false }
                ]
            },
            include: [
                {
                    model: SocialMessage,
                    as: 'socialMessages',
                    attributes: [],
                    required: true,
                    where: {
                        isRead: false,
                        senderId: {
                            [Op.ne]: userId
                        }
                    }
                }
            ],
            distinct: true,
            col: 'id'
        })
    },

    // Para el outbox de emails: ¿el destinatario aún tiene mensajes sin leer en este chat?
    async countUnreadMessagesForUser(socialChatId: SocialChat['id'], userId: SocialMessage['senderId']) {
        return SocialMessage.count({
            where: {
                socialChatId,
                isRead: false,
                senderId: { [Op.ne]: userId }
            }
        })
    },

    async setMessagesAsRead(socialChatId: SocialChat['id'], userId: SocialMessage['senderId']) {
        return SocialMessage.update(
            {
                isRead: true
            },
            {
                where: {
                    socialChatId,
                    isRead: false,
                    senderId: {
                        [Op.ne]: userId
                    }
                }
            }
        )
    }
}
