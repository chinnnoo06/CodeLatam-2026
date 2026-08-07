import Candidate from "../../../models/user/candidate/Candidate"
import { CreationAttributes, literal, Op, Sequelize, Transaction } from "sequelize"
import User from "../../../models/user/User"
import Sex from "../../../models/catalog/Sex"
import State from "../../../models/catalog/State"
import WorkingMethod from "../../../models/catalog/WorkingMethod"
import University from "../../../models/catalog/University"
import TechnologySkill from "../../../models/user/candidate/TechnologySkill"
import Technology from "../../../models/catalog/Technology"
import WorkdayType from "../../../models/catalog/WorkdayType"
import { CandidateUserSuggestionByEntityQuery, CandidateUserSuggestionQuery } from "../../../types/user/candidate/candidate.type"
import SuggestedCandidate from "../../../models/social/suggestions/SuggestedCandidate"
import { UserRole } from "../../../types/enums/user.enum"

export const candidateRepository = {

    async createCandidate(
        data: CreationAttributes<Candidate>,
        transaction?: Transaction
    ) {
        return Candidate.create(data, { transaction })
    },

    async findById(id: Candidate['id'], transaction?: Transaction) {
        return Candidate.findByPk(id, { transaction })
    },

    async findByUserId(userId: Candidate['userId']) {
        return Candidate.findOne({
            where: { userId }
        })
    },

    async getActiveProfileQuery(userId: User['id'], transaction?: Transaction) { //type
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

    async getProfileByOwnerOrCompanyQuery(userId: User['id']) { //type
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

    async getProfileByCandidateQuery(userId: User['id']) { //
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

    async getTechnologiesSkillsQuery(candidateId: Candidate['id']) { //type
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
    },

    async getTechnologiesSkillsIds(candidateId: Candidate['id']) {
        const rows = await TechnologySkill.findAll({
            attributes: ["technologyId"],
            where: { candidateId },
            order: [["technologyId", "ASC"]],
            raw: true
        });

        return rows.map(r => r.technologyId);
    },

    async getSuggestionsByFieldQuery(ownerId: User["id"], value: number, limit = 20, type: "university" | "state"): Promise<CandidateUserSuggestionByEntityQuery[]> { //type
        const whereField = type === "university" ? { universityId: value } : { stateId: value }

        const candidates = await User.findAll({
            where: {
                role: UserRole.CANDIDATE,
                isAccountActive: true,
                id: {
                    [Op.ne]: ownerId,
                    [Op.notIn]: Sequelize.literal(`(
                    SELECT f."followedId" FROM "Follow" f WHERE f."followerId" = ${ownerId}
                )`)
                }
            },
            limit,
            attributes: [
                "id",
                "publicId",
                "userName",
                "profilePhoto",
                "role",
                [
                    Sequelize.literal(`"candidate"."name" || ' ' || "candidate"."surname"`),
                    "name"
                ],
                [
                    Sequelize.literal(`(
                    SELECT CAST(COUNT(*) AS INTEGER)
                    FROM "Follow" f2
                    WHERE f2."followedId" = "User"."id"
                    AND f2."followerId" IN (
                        SELECT f1."followedId"
                        FROM "Follow" f1
                        WHERE f1."followerId" = ${ownerId}
                    )
                )`),
                    "mutualFollows"
                ]
            ],
            include: [
                {
                    model: Candidate,
                    as: "candidate",
                    required: true,
                    where: whereField,
                    attributes: []
                }
            ],
            order: [
                [Sequelize.literal(`"mutualFollows"`), "DESC"],
                ["id", "DESC"]
            ],
            subQuery: false
        })

        return candidates.map(candidate => candidate.get({ plain: true })) as unknown as CandidateUserSuggestionByEntityQuery[]
    },

    async getCandidatesSuggestionsQuery(ownerId: User["id"], cursor: number | null, limit: number): Promise<CandidateUserSuggestionQuery[]> {
        const candidates = await SuggestedCandidate.findAll({
            where: {
                ownerId,
                ...(cursor !== null && {
                    rank: { [Op.gt]: cursor }
                })
            },
            limit,
            order: [["rank", "ASC"]],
            attributes: ["rank"],
            subQuery: false,
            include: [
                {
                    model: User,
                    as: "user", 
                    required: true,
                    where: {
                        isAccountActive: true,
                        id: {
                            [Op.notIn]: Sequelize.literal(`(
                            SELECT f."followedId" FROM "Follow" f WHERE f."followerId" = ${ownerId}
                        )`)
                        }
                    },
                    attributes: [
                        "id",
                        "publicId",
                        "userName",
                        "profilePhoto",
                        "role",
                        [
                            Sequelize.literal(`"user->candidate"."name" || ' ' || "user->candidate"."surname"`),
                            "name"
                        ]
                    ],
                    include: [
                        {
                            model: Candidate,
                            as: "candidate",
                            required: true,
                            attributes: []
                        }
                    ]
                }
            ]
        })

        return candidates.map(candidate => candidate.get({ plain: true })) as unknown as CandidateUserSuggestionQuery[]
    }


}
