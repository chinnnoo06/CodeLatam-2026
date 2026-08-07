import { Table, Column, Model, DataType, ForeignKey, BelongsTo, AllowNull, HasMany, Default } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../../user/User'
import SocialMessage from './SocialMessage'

@Table({
    tableName: 'SocialChat',
    indexes: [
        {
            unique: true,
            fields: ['firstUserId', 'secondUserId']
        }
    ]
})
class SocialChat extends Model<InferAttributes<SocialChat>, InferCreationAttributes<SocialChat, {
    omit: 'firstUser' | 'secondUser' | 'hasMessages' | 'socialMessages' | 'deletedByFirstUser' | 'deletedByFirstUserAt' | 'deletedBySecondUser' | 'deletedBySecondUserAt'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare firstUserId: number

    @BelongsTo(() => User, {
        foreignKey: 'firstUserId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare firstUser?: NonAttribute<User>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare secondUserId: number

    @BelongsTo(() => User, {
        foreignKey: 'secondUserId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare secondUser?: NonAttribute<User>

    @Default(false)
    @AllowNull(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare hasMessages: CreationOptional<boolean>

    @Default(false)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare deletedByFirstUser: CreationOptional<boolean>

    @Default(null)
    @AllowNull(true)
    @Column(DataType.DATE)
    declare deletedByFirstUserAt: CreationOptional<Date | null>

    @Default(false)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare deletedBySecondUser: CreationOptional<boolean>

    @Default(null)
    @AllowNull(true)
    @Column(DataType.DATE)
    declare deletedBySecondUserAt: CreationOptional<Date | null>

    @HasMany(() => SocialMessage, { foreignKey: 'socialChatId' })
    declare socialMessages?: NonAttribute<SocialMessage[]>
}
export default SocialChat;
