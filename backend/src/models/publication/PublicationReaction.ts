import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default, HasMany, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../user/User'
import Publication from './Publication'

@Table({
    tableName: 'PublicationReaction',
    indexes: [
        {
            unique: true,
            fields: ['userId', 'publicationId']
        }
    ]
})

class PublicationReaction extends Model<InferAttributes<PublicationReaction>, InferCreationAttributes<PublicationReaction, {
    omit: 'user' | 'publication'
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
}

export default PublicationReaction;
