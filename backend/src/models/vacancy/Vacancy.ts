import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default, HasMany, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Company from '../user/Company'
import WorkingMethod from '../catalog/WorkingMethod'
import State from '../catalog/State'
import FavoriteVacancy from './FavoriteVacancy'
import WorkdayType from '../catalog/WorkdayType'
import VacancyApplication from './vacancyApplication/VacancyApplication'

@Table({
    tableName: 'Vacancy'
})

class Vacancy extends Model<InferAttributes<Vacancy>, InferCreationAttributes<Vacancy, {
    omit: 'company' | 'workingMethod' | 'workdayType' | 'state'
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

    @ForeignKey(() => Company)
    @AllowNull(false)
    @Column
    declare companyId: number

    @BelongsTo(() => Company, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare company?: NonAttribute<Company>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare title: string

    @AllowNull(false)
    @Column({
        type: DataType.TEXT
    })
    declare description: string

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

    @ForeignKey(() => State)
    @AllowNull(false)
    @Column
    declare stateId: number

    @BelongsTo(() => State, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare state?: NonAttribute<State>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(150)
    })
    declare address: string

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare limitDate: string

    @Default(false)
    @AllowNull(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isPaused: CreationOptional<boolean>

    @HasMany(() => FavoriteVacancy)
    declare favoriteVacancies?: NonAttribute<FavoriteVacancy[]>

    @HasMany(() => VacancyApplication)
    declare applications?: NonAttribute<VacancyApplication[]>
}

export default Vacancy;
