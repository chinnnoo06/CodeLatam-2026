import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../../user/User'

@Table({
    tableName: 'SuggestedCandidate',
    indexes: [
        { unique: true, fields: ['ownerId', 'userId'] },
        { fields: ['ownerId', 'rank'] } // el que hace volar la paginación
    ]
})
class SuggestedCandidate extends Model<InferAttributes<SuggestedCandidate>, InferCreationAttributes<SuggestedCandidate, {
    omit: 'owner' | 'user'
}>> {
    @Column({ primaryKey: true, autoIncrement: true, type: DataType.INTEGER })
    declare id: CreationOptional<number>

    @ForeignKey(() => User)
    @Column
    declare ownerId: number // de quién es esta lista (candidato o empresa)

    @BelongsTo(() => User, { foreignKey: 'ownerId', onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare owner?: NonAttribute<User>

    @ForeignKey(() => User)
    @Column
    declare userId: number // el candidato sugerido (siempre role='candidate')

    @BelongsTo(() => User, { foreignKey: 'userId', onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare user?: NonAttribute<User>

    @Column({ type: DataType.INTEGER, allowNull: false })
    declare rank: number // posición ya cocida: 0,1,2,3...
}

export default SuggestedCandidate;