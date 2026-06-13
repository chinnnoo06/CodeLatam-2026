import { OrderItem, Sequelize } from "sequelize";
import db from "../../config/db";

export const buildCandidateSearchOrder = (normalized: string, candidateAlias: string): OrderItem[] => {
    if (!normalized) return [];

    const lowered = normalized.toLowerCase();

    const escapedNormalized = db.escape(lowered);
    const escapedNormalizedPrefix = db.escape(`${lowered}%`);

    const fullNameExpression = `
        "${candidateAlias}"."name" || ' ' || "${candidateAlias}"."surname"
    `;

    return [
        // Exact username match
        [
            Sequelize.literal(`
                CASE 
                    WHEN LOWER("${candidateAlias}->user"."userName") = ${escapedNormalized}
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
                    WHEN LOWER(${fullNameExpression}) = ${escapedNormalized}
                    THEN 0
                    ELSE 1
                END
            `),
            "ASC"
        ],

        // Username starts with
        [
            Sequelize.literal(`
                CASE 
                    WHEN LOWER("${candidateAlias}->user"."userName") LIKE ${escapedNormalizedPrefix}
                    THEN 0
                    ELSE 1
                END
            `),
            "ASC"
        ],

        // Full name starts with
        [
            Sequelize.literal(`
                CASE 
                    WHEN LOWER(${fullNameExpression}) LIKE ${escapedNormalizedPrefix}
                    THEN 0
                    ELSE 1
                END
            `),
            "ASC"
        ]
    ];
};