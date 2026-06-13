import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Publication from './Publication'

@Table({
    tableName: 'ImagePublication'
})

class ImagePublication extends Model<InferAttributes<ImagePublication>, InferCreationAttributes<ImagePublication, {
    omit: 'publication'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Publication)
    @AllowNull(false)
    @Column
    declare publicationId: number

    @BelongsTo(() => Publication, {
        foreignKey: 'publicationId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare publication?: NonAttribute<Publication>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(150)
    })
    declare image: string

    @Column({
        type: DataType.INTEGER
    })
    declare order: number
}

export default ImagePublication;
