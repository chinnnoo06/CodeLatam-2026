import { OrderItem, Sequelize } from "sequelize";
import db from "../../config/db";

export const buildSocialChatSearchOrder = (normalized: string, userId: number): OrderItem[] => {
    if (!normalized) return [];

    const escapedNormalized = db.escape(normalized.toLowerCase());
    const escapedNormalizedPrefix = db.escape(`${normalized.toLowerCase()}%`);

    // userName del OTRO usuario
    const otherUserName = `
        CASE 
            WHEN "firstUser"."id" = ${userId} THEN "secondUser"."userName"
            ELSE "firstUser"."userName"
        END
    `;

    // nombre completo del OTRO usuario
    const otherFullName = `
        CASE 
            WHEN "firstUser"."id" = ${userId} 
            THEN CASE 
                WHEN "secondUser"."role" = 'candidate' THEN "secondUser->candidate"."name" || ' ' || "secondUser->candidate"."surname"
                WHEN "secondUser"."role" = 'company' THEN "secondUser->company"."name"
            END
            ELSE CASE 
                WHEN "firstUser"."role" = 'candidate' THEN "firstUser->candidate"."name" || ' ' || "firstUser->candidate"."surname"
                WHEN "firstUser"."role" = 'company' THEN "firstUser->company"."name"
            END
        END
    `;

    return [
        [Sequelize.literal(`CASE WHEN LOWER(${otherUserName}) = ${escapedNormalized} THEN 0 ELSE 1 END`), "ASC"],
        [Sequelize.literal(`CASE WHEN LOWER(${otherFullName}) = ${escapedNormalized} THEN 0 ELSE 1 END`), "ASC"],
        [Sequelize.literal(`CASE WHEN LOWER(${otherUserName}) LIKE ${escapedNormalizedPrefix} THEN 0 ELSE 1 END`), "ASC"],
        [Sequelize.literal(`CASE WHEN LOWER(${otherFullName}) LIKE ${escapedNormalizedPrefix} THEN 0 ELSE 1 END`), "ASC"],
    ];
};