import { Table, Column, Model, DataType, ForeignKey, BelongsTo, AllowNull, Unique, HasMany, Default } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import VacancyApplication from '../VacancyApplication'
import ApplicationMessage from './ApplicationMessage'
import { SimpleStatus } from '../../../../types/enums/commom.enum'

@Table({
    tableName: 'ApplicationChat'
})
class ApplicationChat extends Model<InferAttributes<ApplicationChat>, InferCreationAttributes<ApplicationChat, {
    omit: 'vacancyApplication'
}>> {

    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => VacancyApplication)
    @Unique(true)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare vacancyApplicationId: number

    @BelongsTo(() => VacancyApplication, {
        foreignKey: 'vacancyApplicationId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare vacancyApplication?: NonAttribute<VacancyApplication>

    @Default(SimpleStatus.ACTIVE)
    @AllowNull(false)
    @Column({
        type: DataType.ENUM(
            'active',
            'inactive'
        )
    })
    declare status: CreationOptional<SimpleStatus>

    @HasMany(() => ApplicationMessage)
    declare messages?: NonAttribute<ApplicationMessage[]>
}
export default ApplicationChat;
