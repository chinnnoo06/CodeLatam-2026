import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../../user/User'
import Publication from '../Publication'

@Table({
    tableName: 'Comment'
})

class Comment extends Model<InferAttributes<Comment>, InferCreationAttributes<Comment, {
    omit: 'user' | 'publication' | 'parent' | 'replies' | 'replyTo'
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

    @ForeignKey(() => Publication)
    @AllowNull(false)
    @Column
    declare publicationId: number

    @BelongsTo(() => Publication, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare publication?: NonAttribute<Publication>

    @ForeignKey(() => Comment)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare parentId: number | null

    // comentario padre
    @BelongsTo(() => Comment, {
        foreignKey: "parentId",
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare parent?: NonAttribute<Comment>

    // respuestas
    @HasMany(() => Comment, {
        foreignKey: "parentId",
        as: "replies"
    })
    declare replies?: NonAttribute<Comment[]>

    @ForeignKey(() => Comment)
    @AllowNull(true)
    @Column(DataType.INTEGER)
    declare replyToId: number | null

    @BelongsTo(() => Comment, {
        foreignKey: "replyToId",
        as: "replyTo",
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare replyTo?: NonAttribute<Comment>

    @AllowNull(false)
    @Column({
        type: DataType.TEXT
    })
    declare content: string;

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    })
    declare reactionsCount: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    })
    declare repliesCount: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    })
    declare relevanceScore: CreationOptional<number>
}

export default Comment;
