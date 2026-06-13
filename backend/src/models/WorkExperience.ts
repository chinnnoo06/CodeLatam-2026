import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"

import Candidate from './Candidate'
import ExperienceProject from './ExperienceProject'

@Table({
    tableName: 'WorkExperience'
})
class WorkExperience extends Model<InferAttributes<WorkExperience>, InferCreationAttributes<WorkExperience, {
    omit: 'candidate' | 'ExperienceProjects'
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

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare companyName: string

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare startDate: string

    @AllowNull(true)
    @Column({
        type: DataType.DATEONLY
    })
    declare endDate: string | null

    // Relación con proyectos
    @HasMany(() => ExperienceProject)
    declare ExperienceProjects?: NonAttribute<ExperienceProject[]>
}

export default WorkExperience