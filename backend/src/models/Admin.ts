import { Table, Column, Model, DataType, AllowNull, Default, ForeignKey, BelongsTo, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from './User'

@Table({
    tableName: 'Admin'
})

class Admin extends Model<InferAttributes<Admin>, InferCreationAttributes<Admin, {
    omit: 'user'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Unique
    @Column
    declare userId: number

    @BelongsTo(() => User, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare user?: NonAttribute<User>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare name: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare surname: string

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.STRING(6)
    })
    declare employerNumber: string
}

export default Admin;