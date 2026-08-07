import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import Vacancy from './Vacancy'
import Candidate from '../user/candidate/Candidate'

@Table({
    tableName: 'FavoriteVacancy',
    indexes: [
        {
            unique: true,
            fields: ['candidateId', 'vacancyId']
        }
    ]
})

class FavoriteVacancy extends Model<InferAttributes<FavoriteVacancy>, InferCreationAttributes<FavoriteVacancy, {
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
}

export default FavoriteVacancy;
