import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from '../../user/Company'

@Table({
    tableName: 'CompanyNotificationPreference'
})
class CompanyNotificationPreference extends Model<InferAttributes<CompanyNotificationPreference>, InferCreationAttributes<CompanyNotificationPreference, {
    omit: 'company'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @Unique(true)
    @ForeignKey(() => Company)
    @AllowNull(false)
    @Column
    declare companyId: number

    @BelongsTo(() => Company, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare company?: NonAttribute<Company>

    @Default(true)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare emailOnNewApplication: CreationOptional<boolean>

    @Default(true)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare emailOnNewSocialMessage: CreationOptional<boolean>

    @Default(true)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare emailOnNewApplicationMessage: CreationOptional<boolean>
}

export default CompanyNotificationPreference