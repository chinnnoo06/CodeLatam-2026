import { Op, WhereOptions } from "sequelize";
import { buildUserSearchCondition } from "./buildUserSearchCondition";

export const buildSocialChatSearchCondition = (normalized: string, userId: number): WhereOptions => {
    if (!normalized) return {};

    // Con search: matchea SIEMPRE al OTRO usuario
    return {
        [Op.or]: [
            {
                [Op.and]: [
                    { firstUserId: userId },
                    buildUserSearchCondition(normalized, 'secondUser')
                ]
            },
            {
                [Op.and]: [
                    { secondUserId: userId },
                    buildUserSearchCondition(normalized, 'firstUser')
                ]
            }
        ]
    };
};