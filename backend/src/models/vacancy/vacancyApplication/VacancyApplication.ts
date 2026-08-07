import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default, HasMany, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Candidate from '../../user/candidate/Candidate'
import Vacancy from '../Vacancy'
import { VacancyApplicationStatus } from '../../../types/enums/vacancy.enum'

@Table({
    tableName: 'VacancyApplication'
})

class VacancyApplication extends Model<InferAttributes<VacancyApplication>, InferCreationAttributes<VacancyApplication, {
    omit: 'candidate' | 'vacancy'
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

    @ForeignKey(() => Vacancy)
    @AllowNull(false)
    @Column
    declare vacancyId: number

    @BelongsTo(() => Vacancy, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare vacancy?: NonAttribute<Vacancy>

    @Default(VacancyApplicationStatus.APPLIED)
    @AllowNull(false)
    @Column({
        type: DataType.ENUM(
            'applied',
            'reviewing',
            'accepted',
            'rejected'
        ),
    })
    declare status: CreationOptional<VacancyApplicationStatus>
}

export default VacancyApplication;
