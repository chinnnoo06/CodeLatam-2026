import { OrderItem, Sequelize } from "sequelize";
import db from "../../config/db";

export const buildUserSearchOrder = (normalized: string, userAlias: string): OrderItem[] => {
    if (!normalized) return [];

    const escapedNormalized = db.escape(normalized.toLowerCase());
    const escapedNormalizedPrefix = db.escape(`${normalized.toLowerCase()}%`);

    const nameExpression = `
        CASE 
            WHEN "${userAlias}"."role" = 'candidate' 
            THEN "${userAlias}->candidate"."name" || ' ' || "${userAlias}->candidate"."surname"

            WHEN "${userAlias}"."role" = 'company'
            THEN "${userAlias}->company"."name"
        END
    `;

    return [
        // Exact username match
        [
            Sequelize.literal(`
                CASE 
                    WHEN LOWER("${userAlias}"."userName") = ${escapedNormalized}
                    THEN 0
                    ELSE 1
                END
            `),
            "ASC"
        ],

        // Exact full name match
        [
            Sequelize.literal(`
                CASE 
                    WHEN LOWER(${nameExpression}) = ${escapedNormalized}
                    THEN 0
                    ELSE 1
                END
            `),
            "ASC"
        ],

        // Username starts with search
        [
            Sequelize.literal(`
                CASE 
                    WHEN LOWER("${userAlias}"."userName") LIKE ${escapedNormalizedPrefix}
                    THEN 0
                    ELSE 1
                END
            `),
            "ASC"
        ],

        // Full name starts with search
        [
            Sequelize.literal(`
                CASE 
                    WHEN LOWER(${nameExpression}) LIKE ${escapedNormalizedPrefix}
                    THEN 0
                    ELSE 1
                END
            `),
            "ASC"
        ]
    ];
};