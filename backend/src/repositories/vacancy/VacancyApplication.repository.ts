import { CreationAttributes, Op, Order, Sequelize, Transaction } from "sequelize"
import VacancyApplication from "../../models/vacancy/vacancyApplication/VacancyApplication"
import Candidate from "../../models/user/candidate/Candidate"
import User from "../../models/user/User"
import { buildCandidateSearchCondition } from "../../utils/db/buildCandidateSearchCondition"
import { buildCandidateSearchOrder } from "../../utils/db/buildCandidateSearchOrder"
import { VacancyApplicationStatus } from "../../types/enums/vacancy.enum"
import { VacancyApplicationQuery } from "../../types/vacancy/vacancyApplication/vacancyApplication.type"

export const vacancyApplicationRepository = {

    async createApplication(data: CreationAttributes<VacancyApplication>, transaction?: Transaction) {
        return VacancyApplication.create(data, { transaction })
    },

    async findById(id: VacancyApplication['id']) {
        return VacancyApplication.findOne({ where: { id } })
    },

    async findApplication(candidateId: VacancyApplication['candidateId'], vacancyId: VacancyApplication['vacancyId']) {
        return VacancyApplication.findOne({ where: { candidateId, vacancyId } })
    },

    async getAcceptedApplicationIdsByVacancy(vacancyId: VacancyApplication['vacancyId'], applicationIds: VacancyApplication['id'][]) {
        if (applicationIds.length === 0) return [];

        return await VacancyApplication.findAll({
            where: {
                id: applicationIds,
                vacancyId,
                status: VacancyApplicationStatus.ACCEPTED
            },
            attributes: ['id']
        });
    },

    async findApplications(candidateId: VacancyApplication['candidateId'], vacancyIds: VacancyApplication['vacancyId'][]) {
        if (vacancyIds.length === 0) return []

        return await VacancyApplication.findAll({
            where: {
                candidateId,
                vacancyId: vacancyIds
            },
            attributes: ['vacancyId', 'status']
        })
    },

    async getApplicationsCount(vacancyId: VacancyApplication['vacancyId']) {
        return VacancyApplication.count({ where: { vacancyId } })
    },

    async getApplicationsQuery(vacancyId: VacancyApplication['vacancyId'], limit: number, cursor: number | null, search: string, status?: VacancyApplicationStatus): Promise<VacancyApplicationQuery[]> {
        const candidateAlias = "candidate";

        const searchCondition = buildCandidateSearchCondition(search, candidateAlias);

        const order: Order = [
            ...buildCandidateSearchOrder(search, candidateAlias),
            ["id", "DESC"]
        ];

        const applications = await VacancyApplication.findAll({
            where: {
                vacancyId,
                ...(searchCondition as any),
                ...(status && { status }),
                ...(cursor !== null && {
                    id: {
                        [Op.lt]: cursor
                    }
                })
            },
            limit,
            order,
            attributes: {
                exclude: ["candidateId", "vacancyId", "updatedAt"]
            },
            include: [
                {
                    model: Candidate,
                    as: candidateAlias,
                    required: true,
                    attributes: [
                        "id",
                        [
                            Sequelize.literal(
                                `"candidate"."name" || ' ' || "candidate"."surname"`
                            ),
                            "name"
                        ]
                    ],
                    include: [
                        {
                            model: User,
                            as: "user",
                            attributes: [
                                "id",
                                "publicId",
                                "userName",
                                "profilePhoto",
                                "role"
                            ]
                        }
                    ]
                }
            ]
        })

        return applications.map(application => application.get({ plain: true })) as unknown as VacancyApplicationQuery[]
    }
}
