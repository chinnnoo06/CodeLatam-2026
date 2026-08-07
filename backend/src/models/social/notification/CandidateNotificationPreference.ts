import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Candidate from '../../user/candidate/Candidate'

@Table({
    tableName: 'CandidateNotificationPreference'
})
class CandidateNotificationPreference extends Model<InferAttributes<CandidateNotificationPreference>, InferCreationAttributes<CandidateNotificationPreference, {
    omit: 'candidate'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @Unique(true)
    @ForeignKey(() => Candidate)
    @AllowNull(false)
    @Column
    declare candidateId: number

    @BelongsTo(() => Candidate, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare candidate?: NonAttribute<Candidate>

    @Default(true)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare emailOnApplicationStatusChange: CreationOptional<boolean>

    @Default(true)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare emailOnNewSocialMessage: CreationOptional<boolean>

    @Default(true)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare emailOnNewApplicationMessage: CreationOptional<boolean>

    @Default(true)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare emailOnNewVacancyFromFollowedCompany: CreationOptional<boolean>
}

export default CandidateNotificationPreference