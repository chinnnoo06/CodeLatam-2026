import { Table, Column, Model, DataType, AllowNull, HasMany } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import TechnologiesSkills from '../user/candidate/TechnologySkill'
import TechnologiesRequired from '../vacancy/TechnologyRequired'

@Table({
    tableName: 'Technology'
})

class Technology extends Model<InferAttributes<Technology>, InferCreationAttributes<Technology>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare name: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare category: string

    @HasMany(() => TechnologiesSkills)
    declare technologiesSkills?: NonAttribute<TechnologiesSkills[]>

    @HasMany(() => TechnologiesRequired)
    declare technologiesRequired?: NonAttribute<TechnologiesRequired[]>

}

export default Technology;
