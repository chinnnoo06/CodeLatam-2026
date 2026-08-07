import { Table, Column, Model, AllowNull, ForeignKey, BelongsTo, DataType } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"

import Technology from '../../catalog/Technology'
import Candidate from './Candidate'

@Table({
    tableName: 'TechnologySkill'
})

class TechnologySkill extends Model<InferAttributes<TechnologySkill>, InferCreationAttributes<TechnologySkill, {
    omit: 'candidate' | 'technology'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => Candidate)
    @AllowNull(false)
    @Column
    declare candidateId: number

    @BelongsTo(() => Candidate, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare candidate?: NonAttribute<Candidate>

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

export default TechnologySkill;
