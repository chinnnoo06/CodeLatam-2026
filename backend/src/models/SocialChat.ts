import { Table, Column, Model, DataType, ForeignKey, BelongsTo, AllowNull } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from './User'

@Table({
    tableName: 'SocialChat',
    indexes: [
        {
            unique: true,
            fields: ['FirstUserId', 'SecondUserId']
        }
    ]
})
class SocialChat extends Model<InferAttributes<SocialChat>, InferCreationAttributes<SocialChat, {
    omit: 'FirstUser' | 'SecondUser'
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
    declare FirstUserId: number

    @BelongsTo(() => User, {
        foreignKey: 'FirstUserId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare FirstUser?: NonAttribute<User>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare SecondUserId: number

    @BelongsTo(() => User, {
        foreignKey: 'SecondUserId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare SecondUser?: NonAttribute<User>
}
export default SocialChat;
