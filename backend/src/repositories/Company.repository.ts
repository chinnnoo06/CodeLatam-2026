import { CreationAttributes, Transaction } from "sequelize"
import Company from "../models/Company"
import User from "../models/User"
import Sector from "../models/Sector"
import CompanySize from "../models/CompanySize"
import { RFCVerificationStatus } from "../types/enums/company.enum"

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

    async getActiveProfile(userId: User['id'], transaction?: Transaction) {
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

    async getProfile(userId: User['id'], transaction?: Transaction) {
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

}
