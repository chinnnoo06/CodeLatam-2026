import { Op, Sequelize, WhereOptions } from "sequelize";

export const buildCandidateSearchCondition = (normalized: string, candidateAlias: string): WhereOptions => {
    if (!normalized) return {};

    const lowered = normalized.toLowerCase();

    const words = lowered.split(/\s+/);

    const fullNameExpression = Sequelize.literal(`
        LOWER(
            "${candidateAlias}"."name" || ' ' || "${candidateAlias}"."surname"
        )
    `);

    const usernameExpression = Sequelize.fn(
        "LOWER",
        Sequelize.col(`${candidateAlias}->user.userName`)
    );

    if (lowered.length === 1) {
        return {
            [Op.or]: [
                Sequelize.where(usernameExpression, {
                    [Op.like]: `${lowered}%`
                }),

                Sequelize.where(fullNameExpression, {
                    [Op.like]: `${lowered}%`
                })
            ]
        };
    }

    return {
        [Op.and]: words.map(word => ({
            [Op.or]: [
                Sequelize.where(usernameExpression, {
                    [Op.like]: `%${word}%`
                }),

                Sequelize.where(fullNameExpression, {
                    [Op.like]: `%${word}%`
                })
            ]
        }))
    };
};