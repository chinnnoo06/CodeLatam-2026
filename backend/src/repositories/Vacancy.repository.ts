import { CreationAttributes, FindOptions, Includeable, literal, Op, Transaction } from "sequelize"
import Vacancy from "../models/Vacancy"
import FavoriteVacancy from "../models/FavoriteVacancy"
import VacancyApplication from "../models/VacancyApplication"
import Company from "../models/Company"
import User from "../models/User"
import State from "../models/State"
import WorkingMethod from "../models/WorkingMethod"
import WorkdayType from "../models/WorkdayType"
import Candidate from "../models/Candidate"
import TechnologyRequired from "../models/TechnologyRequired"
import { VacancyApplicationStatus } from "../types/enums/vacancy.enum"
import { SimpleStatus } from "../types/enums/commom.enum"
import Technology from "../models/Technology"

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

    async getAppliedVacancies(candidateId: VacancyApplication['candidateId'], limit: number, cursor: number | null, status?: VacancyApplicationStatus) {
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

    async getFavoriteVacancies(candidateId: FavoriteVacancy['candidateId'], limit: number, cursor: number | null) {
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

    async getCompanyProfileVacancies(companyId: Vacancy['companyId'], limit: number, cursor: number | null, status?: SimpleStatus) {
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

    async getFullVacancy(vacancyId: Vacancy['companyId']) {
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
    }
}
