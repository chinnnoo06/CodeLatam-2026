import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../../user/User'

@Table({
    tableName: 'TopCompanyByVacancies',
    timestamps: true,
    indexes: [
        { unique: true, fields: ['userId'] },   // cada empresa (user) aparece una vez
        { fields: ['rank'] }                     // paginación por rank
    ]
})
class TopCompanyByVacancies extends Model<InferAttributes<TopCompanyByVacancies>, InferCreationAttributes<TopCompanyByVacancies, {
    omit: 'user'
}>> {
    @Column({ primaryKey: true, autoIncrement: true, type: DataType.INTEGER })
    declare id: CreationOptional<number>

    @ForeignKey(() => User)
    @Column({ allowNull: false })
    declare userId: number   // el user con role='company'

    @BelongsTo(() => User, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare user?: NonAttribute<User>

    @Column({ type: DataType.INTEGER, allowNull: false })
    declare rank: number
}

export default TopCompanyByVacancies;