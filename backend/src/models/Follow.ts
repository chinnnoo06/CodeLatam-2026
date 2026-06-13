import { Table, Column, Model, DataType, ForeignKey, Unique, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from './User'

@Table({
    tableName: 'Follow',
    indexes: [
        {
            unique: true,
            fields: ['followerId', 'followedId']
        }
    ]
})
class Follow extends Model<InferAttributes<Follow>, InferCreationAttributes<Follow, {
    omit: 'follower' | 'followed'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => User)
    @Column
    declare followerId: number

    @BelongsTo(() => User, {
        foreignKey: 'followerId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare follower?: NonAttribute<User>


    @ForeignKey(() => User)
    @Column
    declare followedId: number

    @BelongsTo(() => User, {
        foreignKey: 'followedId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare followed?: NonAttribute<User>
}

export default Follow;
