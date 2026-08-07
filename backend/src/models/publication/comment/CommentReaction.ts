import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../../user/User'
import Comment from './Comment'

@Table({
    tableName: 'CommentReaction',
    indexes: [
        {
            unique: true,
            fields: ['userId', 'commentId']
        }
    ]
})

class CommentReaction extends Model<InferAttributes<CommentReaction>, InferCreationAttributes<CommentReaction, {
    omit: 'user' | 'comment'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column
    declare userId: number

    @BelongsTo(() => User, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare user?: NonAttribute<User>

    @ForeignKey(() => Comment)
    @AllowNull(false)
    @Column
    declare commentId: number

    @BelongsTo(() => Comment, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare comment?: NonAttribute<Comment>
}

export default CommentReaction;
