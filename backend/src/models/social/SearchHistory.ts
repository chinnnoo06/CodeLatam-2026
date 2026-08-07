import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../user/User'

@Table({
    tableName: 'SearchHistory',
    indexes: [
        // un usuario no repite al mismo usuario buscado (para hacer upsert / mover arriba)
        { unique: true, fields: ['userId', 'resultUserId'] },
        // para traer y ordenar el historial de un usuario por recencia
        { fields: ['userId', 'updatedAt'] }
    ]
})
class SearchHistory extends Model<InferAttributes<SearchHistory>, InferCreationAttributes<SearchHistory, {
    omit: 'user' | 'resultUser'
}>> {
    @Column({ primaryKey: true, autoIncrement: true, type: DataType.INTEGER })
    declare id: CreationOptional<number>

    // quién realizó la búsqueda (dueño del historial)
    @ForeignKey(() => User)
    @Column({ allowNull: false })
    declare userId: number

    @BelongsTo(() => User, { foreignKey: 'userId', as: 'user', onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare user?: NonAttribute<User>

    // el usuario resultante que fue visitado desde la búsqueda
    @ForeignKey(() => User)
    @Column({ allowNull: false })
    declare resultUserId: number

    @BelongsTo(() => User, { foreignKey: 'resultUserId', as: 'resultUser', onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare resultUser?: NonAttribute<User>

}

export default SearchHistory;