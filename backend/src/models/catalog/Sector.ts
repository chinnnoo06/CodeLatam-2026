import { Table, Column, Model, DataType, AllowNull } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"

@Table({
    tableName: 'Sector'
})

class Sector extends Model<InferAttributes<Sector>, InferCreationAttributes<Sector>> {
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
}

export default Sector;
