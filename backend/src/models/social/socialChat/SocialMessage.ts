import { Table, Column, Model, DataType, ForeignKey, BelongsTo, AllowNull, Unique, Default } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"

import SocialChat from './SocialChat'
import User from '../../user/User'

@Table({
    tableName: 'SocialMessage'
})
class SocialMessage extends Model<InferAttributes<SocialMessage>, InferCreationAttributes<SocialMessage, {
    omit: 'socialChat' | 'sender'
}>> {

    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => SocialChat)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare socialChatId: number

    @BelongsTo(() => SocialChat, {
        foreignKey: 'socialChatId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare socialChat?: NonAttribute<SocialChat>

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

export default SocialMessage