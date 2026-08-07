import { CreationAttributes, FindOptions, Includeable, literal, Op, OrderItem, Sequelize, Transaction, WhereOptions } from "sequelize"
import Vacancy from "../../models/vacancy/Vacancy"
import FavoriteVacancy from "../../models/vacancy/FavoriteVacancy"
import VacancyApplication from "../../models/vacancy/vacancyApplication/VacancyApplication"
import Company from "../../models/user/Company"
import User from "../../models/user/User"
import State from "../../models/catalog/State"
import WorkingMethod from "../../models/catalog/WorkingMethod"
import WorkdayType from "../../models/catalog/WorkdayType"
import Candidate from "../../models/user/candidate/Candidate"
import TechnologyRequired from "../../models/vacancy/TechnologyRequired"
import { VacancyApplicationStatus } from "../../types/enums/vacancy.enum"
import { SimpleStatus } from "../../types/enums/commom.enum"
import Technology from "../../models/catalog/Technology"
import { SearchVacanciesFilters, VacancyRecommendationFilters } from "../../types/vacancy/vacancy.type"

const buildVacancyQueryBase = (limit: number): FindOptions => ({
    subQuery: false,
    limit,
    order: [["id", "DESC"]],
    attributes: {
        exclude: [
            "companyId",
            "description",
            "address",
            "workingMethodId",
            "workdayTypeId",
            "stateId",
            "updatedAt"
        ]
    },
    include: [
        {
            model: Company,
            required: true,
            attributes: ["id", "name"],
            include: [
                {
                    model: User,
                    attributes: ["id", "publicId", "userName", "profilePhoto", "role"]
                }
            ]
        },
        {
            model: State,
            attributes: ["id", "name"]
        },
        {
            model: WorkingMethod,
            attributes: ["id", "name"]
        },
        {
            model: WorkdayType,
            attributes: ["id", "name"]
        },
    ]
})

export const vacancyRepository = {

    async createVacancy(data: CreationAttributes<Vacancy>, transaction?: Transaction) {
        return Vacancy.create(data, { transaction })
    },

    async findByPublicId(publicId: Vacancy['publicId']) {
        return Vacancy.findOne({ where: { publicId } })
    },

    async createFavoriteVacancy(data: CreationAttributes<FavoriteVacancy>) {
        return FavoriteVacancy.create(data)
    },

    async addTechnologiesRequired(vacancyId: Vacancy['companyId'], technologyIds: number[], transaction?: Transaction) {
        if (!technologyIds || technologyIds.length === 0) return;

        const records = technologyIds.map(techId => ({
            vacancyId,
            technologyId: techId
        }));

        return TechnologyRequired.bulkCreate(records, { transaction, ignoreDuplicates: true });
    },

    async findFavoriteVacancy(candidateId: FavoriteVacancy['candidateId'], vacancyId: FavoriteVacancy['vacancyId']) {
        return FavoriteVacancy.findOne({ where: { candidateId, vacancyId } })
    },

    async findFavoriteVacancies(candidateId: Candidate['id'], vacancyIds: Vacancy['id'][]) {
        return await FavoriteVacancy.findAll({
            where: {
                candidateId,
                vacancyId: vacancyIds
            },
            attributes: ['vacancyId']
        })
    },

    async getAppliedVacanciesQuery(candidateId: VacancyApplication['candidateId'], limit: number, cursor: number | null, status?: VacancyApplicationStatus) {  //type
        const base = buildVacancyQueryBase(limit)

        return Vacancy.findAll({
            ...base,

            include: [
                {
                    model: VacancyApplication,
                    required: true,
                    where: {
                        candidateId,
                        ...(status && { status }),
                        ...(cursor !== null && {
                            id: {
                                [Op.lt]: cursor
                            }
                        })
                    },
                    attributes: ["id"]
                },

                ...(base.include as Includeable[])
            ],

            order: [
                [
                    { model: VacancyApplication, as: "applications" },
                    "createdAt",
                    "DESC"
                ]
            ]
        })
    },

    async getFavoriteVacanciesQuery(candidateId: FavoriteVacancy['candidateId'], limit: number, cursor: number | null) {  //type
        const base = buildVacancyQueryBase(limit)

        return Vacancy.findAll({
            ...base,

            include: [
                {
                    model: FavoriteVacancy,
                    as: "favoriteVacancies",
                    required: true,
                    where: {
                        candidateId,
                        ...(cursor !== null && {
                            id: {
                                [Op.lt]: cursor
                            }
                        })
                    },
                    attributes: ["id"]
                },

                ...(base.include as Includeable[])
            ],

            order: [
                [
                    { model: FavoriteVacancy, as: "favoriteVacancies" },
                    "createdAt",
                    "DESC"
                ]
            ]
        })
    },

    async getCompanyProfileVacanciesQuery(companyId: Vacancy['companyId'], limit: number, cursor: number | null, status?: SimpleStatus) {  //type
        const base = buildVacancyQueryBase(limit)

        const today = new Date().toISOString().split("T")[0]

        let limitDateFilter = {}

        if (status === "active") {
            limitDateFilter = {
                limitDate: {
                    [Op.gte]: today
                }
            }
        }

        if (status === "inactive") {
            limitDateFilter = {
                limitDate: {
                    [Op.lt]: today
                }
            }
        }

        return Vacancy.findAll({
            ...base,
            where: {
                companyId,
                ...(cursor !== null && {
                    id: {
                        [Op.lt]: cursor
                    }
                }),
                ...limitDateFilter
            }
        })
    },

    async getFullVacancyQuery(vacancyId: Vacancy['companyId']) {  //type
        return Vacancy.findOne({
            where: { id: vacancyId },
            attributes: {
                exclude: ["companyId", "workingMethodId", "workdayTypeId", "stateId", "updatedAt"]
            },
            include: [
                {
                    model: Company,
                    required: true,
                    attributes: ["id", "name"],
                    include: [
                        {
                            model: User,
                            attributes: ["id", "publicId", "userName", "profilePhoto", "role"]
                        }
                    ]
                },
                {
                    model: State,
                    attributes: ["id", "name"]
                },
                {
                    model: WorkingMethod,
                    attributes: ["id", "name"]
                },
                {
                    model: WorkdayType,
                    attributes: ["id", "name"]
                },
            ]

        })
    },

    async getTechnologiesRequired(vacancyId: TechnologyRequired['vacancyId']) {
        return Technology.findAll({
            attributes: ["id", "name", "category"],
            include: [
                {
                    model: TechnologyRequired,
                    as: "technologiesRequired",
                    attributes: [],
                    required: true,
                    where: { vacancyId }
                }
            ],
            order: [
                [
                    literal(`
                    CASE 
                        WHEN "Technology"."category" = 'Lenguaje de Programación' THEN 1
                        WHEN "Technology"."category" = 'Framework/Librería' THEN 2
                        WHEN "Technology"."category" = 'Base de Datos' THEN 3
                        WHEN "Technology"."category" = 'PLC y Control Industrial' THEN 4
                        WHEN "Technology"."category" = 'Herramienta de IA y Ciencia de Datos' THEN 5
                        ELSE 99
                    END
                `),
                    "ASC"
                ],
                ["id", "ASC"]
            ]
        });
    },

    async getRecommendedVacanciesQuery(filters: VacancyRecommendationFilters, limit: number, offset: number) {  //type
        const IN_PERSON = 1, HYBRID = 3

        const base = buildVacancyQueryBase(limit)

        const today = new Date().toISOString().split("T")[0]

        const { allowedMethods, allowedWorkdayTypes, requiredStateId, userStateId, technologiesSkillsIds } = filters

        const hasTechs = technologiesSkillsIds.length > 0

        const stateBonusExpr = literal(`(
            CASE
                WHEN "Vacancy"."workingMethodId" IN (${IN_PERSON}, ${HYBRID})
                AND "Vacancy"."stateId" = ${Number(userStateId)}
                THEN 1 ELSE 0
            END
        )`)

        const order: OrderItem[] = [
            [stateBonusExpr, "DESC"]
        ]

        if (hasTechs) {
            const techMatchExpr = literal(`(
                SELECT COUNT(*)
                FROM "TechnologyRequired" tr
                WHERE tr."vacancyId" = "Vacancy"."id"
                AND tr."technologyId" IN (${technologiesSkillsIds.join(",")})
            )`)
            order.push([techMatchExpr, "DESC"])
        }

        order.push(["id", "DESC"])

        return Vacancy.findAll({
            ...base,
            offset,
            where: {
                limitDate: { [Op.gte]: today },
                workingMethodId: { [Op.in]: allowedMethods },
                workdayTypeId: { [Op.in]: allowedWorkdayTypes },
                ...(requiredStateId !== null && { stateId: requiredStateId })
            },
            order
        })
    },

    async searchVacanciesQuery(filters: SearchVacanciesFilters, limit: number, offset: number) {
        const base = buildVacancyQueryBase(limit)

        const today = new Date().toISOString().split("T")[0]

        const { workingMethodId, workdayTypeId, stateId, technologiesRequired } = filters

        const hasTechs = !!technologiesRequired && technologiesRequired.length > 0

        const where: WhereOptions = {
            limitDate: { [Op.gte]: today },
            ...(workingMethodId !== undefined && { workingMethodId }),
            ...(workdayTypeId !== undefined && { workdayTypeId }),
            ...(stateId !== undefined && { stateId }),
            ...(hasTechs && {
                [Op.and]: [
                    literal(`EXISTS (
                    SELECT 1
                    FROM "TechnologyRequired" tr
                    WHERE tr."vacancyId" = "Vacancy"."id"
                      AND tr."technologyId" IN (${technologiesRequired!.join(",")})
                )`)
                ]
            })
        }

        const order: OrderItem[] = []

        if (hasTechs) {
            const techMatchExpr = literal(`(
            SELECT COUNT(*)
            FROM "TechnologyRequired" tr
            WHERE tr."vacancyId" = "Vacancy"."id"
              AND tr."technologyId" IN (${technologiesRequired!.join(",")})
        )`)
            order.push([techMatchExpr, "DESC"])
        }

        order.push(["id", "DESC"])

        return Vacancy.findAll({
            ...base,
            offset,
            where,
            order
        })
    },

    async getActiveVacanciesCount(companiesIds: Company['id'][]) {
        return Vacancy.findAll({
            where: {
                companyId: { [Op.in]: companiesIds },
                isPaused: false,
                limitDate: { [Op.gte]: Sequelize.literal('CURRENT_DATE') }
            },
            attributes: [
                'companyId',
                [Sequelize.literal('CAST(COUNT(*) AS INTEGER)'), 'activeCount']
            ],
            group: ['companyId'],
            raw: true
        }) as unknown as { companyId: number; activeCount: number }[]
    },
}
