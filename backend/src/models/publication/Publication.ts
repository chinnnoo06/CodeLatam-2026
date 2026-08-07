import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default, HasMany, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../user/User'
import ImagePublication from './ImagePublication'
import FavoritePublication from './FavoritePublication'
import PublicationReaction from './PublicationReaction'
import Comment from './comment/Comment'

@Table({
    tableName: 'Publication'
})

class Publication extends Model<InferAttributes<Publication>, InferCreationAttributes<Publication, {
    omit: 'user' | 'imagesPublication' | 'favoritePublications' | 'publicationReactions' | 'comments'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @Unique(true)
    @AllowNull(false)
    @Default(DataType.UUIDV4)
    @Column({
        type: DataType.UUID
    })
    declare publicId: CreationOptional<string>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column
    declare userId: number

    @BelongsTo(() => User, {
        foreignKey: 'userId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare user?: NonAttribute<User>

    @AllowNull(false)
    @Column({
        type: DataType.TEXT
    })
    declare content: string

    @Default(false)
    @AllowNull(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare hideLikes: CreationOptional<boolean>

    @Default(false)
    @AllowNull(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare hideComments: CreationOptional<boolean>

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
    declare commentsCount: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    })
    declare savedCount: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    })
    declare relevanceScore: CreationOptional<number>

    @HasMany(() => ImagePublication)
    declare imagesPublication?: NonAttribute<ImagePublication[]>

    @HasMany(() => FavoritePublication)
    declare favoritePublications?: NonAttribute<FavoritePublication[]>

    @HasMany(() => PublicationReaction)
    declare publicationReactions?: NonAttribute<PublicationReaction[]>

    @HasMany(() => Comment)
    declare comments?: NonAttribute<Comment[]>
}

export default Publication;
