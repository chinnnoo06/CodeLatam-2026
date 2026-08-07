import { CreationAttributes, Op, Sequelize, Transaction } from "sequelize"
import Company from "../../models/user/Company"
import User from "../../models/user/User"
import Sector from "../../models/catalog/Sector"
import CompanySize from "../../models/catalog/CompanySize"
import { RFCVerificationStatus } from "../../types/enums/company.enum"
import TopCompanyByVacancies from "../../models/social/suggestions/TopCompanyByVacancies"
import { TopCompanyQuery } from "../../types/user/company/company.type"

export const companyRepository = {

    async createCompany(
        data: CreationAttributes<Company>,
        transaction?: Transaction
    ) {
        return Company.create(data, { transaction })
    },

    async findById(id: Company['id'], transaction?: Transaction) {
        return Company.findOne({ where: { id }, transaction })
    },

    async findByUserId(userId: Company['userId'], transaction?: Transaction) {
        return Company.findOne({
            where: { userId },
            transaction
        })
    },

    async getActiveProfileQuery(userId: User['id'], transaction?: Transaction) { //type
        return Company.findOne({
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

    async getProfileQuery(userId: User['id'], transaction?: Transaction) { //type
        return Company.findOne({
            where: { userId },

            attributes: {
                exclude: [
                    "userId",
                    "proofOfTaxStatus",
                    "rfc",
                    "rfcStatus",
                    "sectorId",
                    "companySizeId",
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
                    model: Sector,
                    attributes: ["id", "name"]
                },
                {
                    model: CompanySize,
                    attributes: ["id", "name", "quantity"]
                }
            ],

            transaction
        })
    },

    async getUnverifiedRfcCompanies() {
        return Company.findAll({
            where: {
                rfcStatus: RFCVerificationStatus.PENDING
            }
        })
    },

    async getCompaniesSuggestionsQuery(ownerId: User["id"], cursor: number | null, limit: number): Promise<TopCompanyQuery[]> {
        const companies = await TopCompanyByVacancies.findAll({
            where: {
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
                            Sequelize.literal(`"user->company"."name"`),
                            "name"
                        ],
                        [
                            Sequelize.literal(`"user->company"."id"`),
                            "companyId"
                        ]
                    ],
                    include: [
                        {
                            model: Company,
                            as: "company",
                            required: true,
                            attributes: []
                        }
                    ]
                }
            ]
        })

        return companies.map(company => company.get({ plain: true })) as unknown as TopCompanyQuery[]
    }

}
