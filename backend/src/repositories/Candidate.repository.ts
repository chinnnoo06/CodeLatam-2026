import Candidate from "../models/Candidate"
import { CreationAttributes, literal, Transaction } from "sequelize"
import User from "../models/User"
import Sex from "../models/Sex"
import State from "../models/State"
import WorkingMethod from "../models/WorkingMethod"
import University from "../models/University"
import TechnologySkill from "../models/TechnologySkill"
import Technology from "../models/Technology"
import WorkdayType from "../models/WorkdayType"

export const candidateRepository = {

    async createCandidate(
        data: CreationAttributes<Candidate>,
        transaction?: Transaction
    ) {
        return Candidate.create(data, { transaction })
    },

    async findByUserId(userId: Candidate['userId'], transaction?: Transaction) {
        return Candidate.findOne({
            where: { userId },
            transaction
        })
    },

    async getActiveProfile(userId: User['id'], transaction?: Transaction) {
        return Candidate.findOne({
            where: { userId },

            attributes: {
                exclude: [
                    "userId",
                    "createdAt",
                    "updatedAt"
                ]
            },

            include: [
                {
                    model: User,
                    attributes: ["id", "email", "userName", "profilePhoto", "role", "publicId"]
                }
            ],

            transaction
        })
    },

    async getProfileByOwnerOrCompany(userId: User['id']) {
        return Candidate.findOne({
            where: { userId },

            attributes: {
                exclude: [
                    "userId",
                    "sexId",
                    "stateId",
                    "workingMethodId",
                    "workdayTypeId",
                    "universityId",
                    "createdAt",
                    "updatedAt"
                ]
            },

            include: [
                {
                    model: User,
                    attributes: ["id", "email", "userName", "profilePhoto", "publicId", "role"]
                },
                {
                    model: Sex,
                    attributes: ["id", "name"]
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
                {
                    model: University,
                    attributes: ["id", "name"]
                }
            ]
        })
    },

    async getProfileByCandidate(userId: User['id']) {
        return Candidate.findOne({
            where: { userId },

            attributes: {
                exclude: [
                    "userId",
                    "dateOfBirth",
                    "address",
                    "timeToCompleteStudies",
                    "sexId",
                    "stateId",
                    "workingMethodId",
                    "universityId",
                    "createdAt",
                    "updatedAt"
                ]
            },

            include: [
                {
                    model: User,
                    attributes: ["id", "userName", "profilePhoto", "publicId", "role"]
                },
                {
                    model: University,
                    attributes: ["id", "name"]
                }
            ]
        })
    },

    async addTechnologiesSkills(candidateId: Candidate['id'], technologyIds: number[], transaction?: Transaction) {
        if (!technologyIds || technologyIds.length === 0) return;

        const records = technologyIds.map(techId => ({
            candidateId,
            technologyId: techId
        }));

        return TechnologySkill.bulkCreate(records, { transaction, ignoreDuplicates: true });
    },

    async clearTechnologiesSkills(candidateId: Candidate['id']) {
        return TechnologySkill.destroy({
            where: { candidateId }
        });
    },

    async getTechnologiesSkills(candidateId: Candidate['id']) {
        return Technology.findAll({
            attributes: ["id", "name", "category"],
            include: [
                {
                    model: TechnologySkill,
                    as: "technologiesSkills",
                    attributes: [],
                    required: true,
                    where: { candidateId }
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
