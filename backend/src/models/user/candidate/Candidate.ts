import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Sex from '../../catalog/Sex'
import State from '../../catalog/State'
import WorkingMethod from '../../catalog/WorkingMethod'
import University from '../../catalog/University'
import { TimeToCompleteStudies } from '../../../types/enums/candidate.enum'
import WorkdayType from '../../catalog/WorkdayType'
import User from '../User'

@Table({
    tableName: 'Candidate'
})

class Candidate extends Model<InferAttributes<Candidate>, InferCreationAttributes<Candidate, {
    omit: 'user' | 'sex' | 'state' | 'workingMethod' | 'workdayType' | 'university'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Unique
    @Column
    declare userId: number

    @BelongsTo(() => User, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare user?: NonAttribute<User>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare name: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare surname: string

    @AllowNull(false)
    @Column({
        type: DataType.TEXT
    })
    declare aboutMe: string

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare dateOfBirth: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(150)
    })
    declare address: string

    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare githubUrl: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare portfolioUrl: CreationOptional<string | null>

    @AllowNull(true)
    @Column({
        type: DataType.STRING(150)
    })
    declare cv: CreationOptional<string | null>

    @ForeignKey(() => Sex)
    @AllowNull(false)
    @Column
    declare sexId: number

    @BelongsTo(() => Sex, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare sex?: NonAttribute<Sex>

    @ForeignKey(() => State)
    @AllowNull(false)
    @Column
    declare stateId: number

    @BelongsTo(() => State, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare state?: NonAttribute<State>

    @ForeignKey(() => WorkingMethod)
    @AllowNull(false)
    @Column
    declare workingMethodId: number

    @BelongsTo(() => WorkingMethod, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare workingMethod?: NonAttribute<WorkingMethod>

    @ForeignKey(() => WorkdayType)
    @AllowNull(false)
    @Column
    declare workdayTypeId: number

    @BelongsTo(() => WorkdayType, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare workdayType?: NonAttribute<WorkdayType>

    @ForeignKey(() => University)
    @AllowNull(false)
    @Column
    declare universityId: number

    @BelongsTo(() => University, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare university?: NonAttribute<University>

    @AllowNull(true)
    @Column({
        type: DataType.ENUM(
            '6 MESES',
            '1 AÑO',
            '2 AÑOS',
            'MAS DE 2 AÑOS',
            'GRADUADO'
        )
    })
    declare timeToCompleteStudies: CreationOptional<TimeToCompleteStudies | null>
}

export default Candidate;