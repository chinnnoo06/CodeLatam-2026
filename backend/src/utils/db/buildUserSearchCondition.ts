import { Op, Sequelize, WhereOptions } from "sequelize";

export const buildUserSearchCondition = (normalized: string, userAlias: string): WhereOptions => {
    if (!normalized) return {};

    const words = normalized.split(/\s+/);

    const nameExpression = Sequelize.literal(`
        LOWER(
            CASE 
                WHEN "${userAlias}"."role" = 'candidate' 
                THEN "${userAlias}->candidate"."name" || ' ' || "${userAlias}->candidate"."surname"
                WHEN "${userAlias}"."role" = 'company'
                THEN "${userAlias}->company"."name"
            END
        )
    `);

    if (normalized.length === 1) {
        return {
            [Op.or]: [
                Sequelize.where(
                    Sequelize.fn("LOWER", Sequelize.col(`${userAlias}.userName`)),
                    { [Op.like]: `${normalized}%` }
                ),
                Sequelize.where(nameExpression, {
                    [Op.like]: `${normalized}%`
                })
            ]
        };
    }

    return {
        [Op.and]: words.map(word => ({
            [Op.or]: [
                Sequelize.where(
                    Sequelize.fn("LOWER", Sequelize.col(`${userAlias}.userName`)),
                    { [Op.like]: `%${word}%` }
                ),
                Sequelize.where(nameExpression, {
                    [Op.like]: `%${word}%`
                })
            ]
        }))
    };
};