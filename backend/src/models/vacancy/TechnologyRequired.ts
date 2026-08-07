import { Table, Column, Model, AllowNull, ForeignKey, BelongsTo, DataType } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"

import Technology from '../catalog/Technology'
import Vacancy from './Vacancy'

@Table({
    tableName: 'TechnologyRequired'
})

class TechnologyRequired extends Model<InferAttributes<TechnologyRequired>, InferCreationAttributes<TechnologyRequired, {
    omit: 'vacancy' | 'technology'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Vacancy)
    @AllowNull(false)
    @Column
    declare vacancyId: number

    @BelongsTo(() => Vacancy, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare vacancy?: NonAttribute<Vacancy>

    @ForeignKey(() => Technology)
    @AllowNull(false)
    @Column
    declare technologyId: number

    @BelongsTo(() => Technology, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare technology?: NonAttribute<Technology>
}

export default TechnologyRequired;
