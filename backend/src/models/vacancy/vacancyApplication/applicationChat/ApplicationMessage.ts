import { Table, Column, Model, DataType, ForeignKey, BelongsTo, AllowNull, Unique, Default } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"

import ApplicationChat from './ApplicationChat'
import User from '../../../user/User'

@Table({
    tableName: 'ApplicationMessage'
})
class ApplicationMessage extends Model<InferAttributes<ApplicationMessage>, InferCreationAttributes<ApplicationMessage, {
    omit: 'applicationChat' | 'sender'
}>> {

    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => ApplicationChat)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare applicationChatId: number

    @BelongsTo(() => ApplicationChat, {
        foreignKey: 'applicationChatId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare applicationChat?: NonAttribute<ApplicationChat>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare senderId: number

    @BelongsTo(() => User, {
        foreignKey: 'senderId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare sender?: NonAttribute<User>

    @AllowNull(false)
    @Column(DataType.TEXT)
    declare content: string

    @Default(false)
    @AllowNull(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isRead: CreationOptional<boolean>
}

export default ApplicationMessage