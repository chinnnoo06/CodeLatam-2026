import { Table, Column, Model, DataType, AllowNull } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"

@Table({
    tableName: 'WorkingMethod'
})

class WorkingMethod extends Model<InferAttributes<WorkingMethod>, InferCreationAttributes<WorkingMethod>> {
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
}

export default WorkingMethod;
