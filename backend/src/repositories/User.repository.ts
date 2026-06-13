import User from "../models/User"
import { CreationAttributes, Transaction } from "sequelize"

export const userRepository = {

    async findByEmail(email: User["email"], transaction?: Transaction) {
        return User.findOne({ where: { email }, transaction })
    },

    async findByUserName(userName: User['userName'], transaction?: Transaction) {
        return User.findOne({ where: { userName }, transaction })
    },

    async findById(id: User['id'], transaction?: Transaction) {
        return User.findOne({ where: { id }, transaction })
    },

    async findByPublicId(publicId: User['publicId']) {
        return User.findOne({ where: { publicId } })
    },

    async createUser(
        data: CreationAttributes<User>,
        transaction?: Transaction
    ) {
        return User.create(data, { transaction })
    },

    async findVerificationToken(
        token: User["verificationToken"],
        transaction?: Transaction
    ) {
        return User.findOne({
            where: { verificationToken: token },
            transaction
        })
    },

    async findResetPasswordToken(
        token: User["resetPasswordToken"],
        transaction?: Transaction
    ) {
        return User.findOne({
            where: { resetPasswordToken: token },
            transaction
        })
    },

    async findNewEmailToken(
        token: User["newEmailToken"],
        transaction?: Transaction
    ) {
        return User.findOne({
            where: { newEmailToken: token },
            transaction
        })
    },

    async getProfileStats(id: User['id']): Promise<{
        publicationsCount: number
        followersCount: number
        followingCount: number
    } | null> {
        const user = await User.findOne({
            where: { id },
            attributes: ['publicationsCount', 'followersCount', 'followingCount']
        })

        if (!user) return null

        return {
            publicationsCount: user.publicationsCount,
            followersCount: user.followersCount,
            followingCount: user.followingCount
        }
    }


}
