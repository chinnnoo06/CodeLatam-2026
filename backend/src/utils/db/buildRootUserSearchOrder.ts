import { OrderItem, Sequelize } from "sequelize";
import db from "../../config/db";

export const buildRootUserSearchOrder = (normalized: string): OrderItem[] => {
    if (!normalized) return [];

    const escapedNormalized = db.escape(normalized.toLowerCase());
    const escapedNormalizedPrefix = db.escape(`${normalized.toLowerCase()}%`);

    const nameExpression = `
        CASE 
            WHEN "User"."role" = 'candidate' 
            THEN "candidate"."name" || ' ' || "candidate"."surname"
            WHEN "User"."role" = 'company'
            THEN "company"."name"
        END
    `;

    return [
        [Sequelize.literal(`CASE WHEN LOWER("User"."userName") = ${escapedNormalized} THEN 0 ELSE 1 END`), "ASC"],
        [Sequelize.literal(`CASE WHEN LOWER(${nameExpression}) = ${escapedNormalized} THEN 0 ELSE 1 END`), "ASC"],
        [Sequelize.literal(`CASE WHEN LOWER("User"."userName") LIKE ${escapedNormalizedPrefix} THEN 0 ELSE 1 END`), "ASC"],
        [Sequelize.literal(`CASE WHEN LOWER(${nameExpression}) LIKE ${escapedNormalizedPrefix} THEN 0 ELSE 1 END`), "ASC"]
    ];
};