import { Table, Column, Model, DataType, AllowNull } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"

@Table({
    tableName: 'CompanySize'
})

class CompanySize extends Model<InferAttributes<CompanySize>, InferCreationAttributes<CompanySize>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(30)
    })
    declare name: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(30)
    })
    declare quantity: string
}

export default CompanySize;
