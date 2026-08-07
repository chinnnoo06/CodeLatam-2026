import { Op, Sequelize, WhereOptions } from "sequelize";

export const buildRootUserSearchCondition = (normalized: string): WhereOptions => {
    if (!normalized) return {};

    const words = normalized.split(/\s+/);

    const nameExpression = Sequelize.literal(`
        LOWER(
            CASE 
                WHEN "User"."role" = 'candidate' 
                THEN "candidate"."name" || ' ' || "candidate"."surname"
                WHEN "User"."role" = 'company'
                THEN "company"."name"
            END
        )
    `);

    if (normalized.length === 1) {
        return {
            [Op.or]: [
                Sequelize.where(
                    Sequelize.fn("LOWER", Sequelize.col("User.userName")),
                    { [Op.like]: `${normalized}%` }
                ),
                Sequelize.where(nameExpression, { [Op.like]: `${normalized}%` })
            ]
        };
    }

    return {
        [Op.and]: words.map(word => ({
            [Op.or]: [
                Sequelize.where(
                    Sequelize.fn("LOWER", Sequelize.col("User.userName")),
                    { [Op.like]: `%${word}%` }
                ),
                Sequelize.where(nameExpression, { [Op.like]: `%${word}%` })
            ]
        }))
    };
};