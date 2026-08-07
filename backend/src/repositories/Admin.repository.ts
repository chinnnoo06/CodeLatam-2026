import Admin from "../models/user/Admin"
import { CreationAttributes, Transaction } from "sequelize"

export const adminRepository = {
    async createAdmin(
        data: CreationAttributes<Admin>,
        transaction?: Transaction
    ) {
        return Admin.create(data, { transaction })
    },
}
