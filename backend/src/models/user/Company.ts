import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Unique } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from './User'
import Sector from '../catalog/Sector'
import CompanySize from '../catalog/CompanySize'
import { RFCVerificationStatus } from '../../types/enums/company.enum'

@Table({
    tableName: 'Company'
})

class Company extends Model<InferAttributes<Company>, InferCreationAttributes<Company, {
    omit: 'user' | 'sector' | 'companySize'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>


    @ForeignKey(() => User)
    @AllowNull(false)
    @Unique
    @Column
    declare userId: number

    @BelongsTo(() => User, {
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare user?: NonAttribute<User>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare name: string

    @AllowNull(false)
    @Column({
        type: DataType.TEXT
    })
    declare description: string

    @AllowNull(false)
    @Column({
        type: DataType.DATEONLY
    })
    declare creationDate: string

    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare webSiteUrl: CreationOptional<string | null>

    @AllowNull(false)
    @Column({
        type: DataType.STRING(150)
    })
    declare proofOfTaxStatus: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(12)
    })
    declare rfc: string

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(
            'pending',
            'verified',
            'rejected'
        )
    })
    declare rfcStatus: RFCVerificationStatus

    @ForeignKey(() => Sector)
    @AllowNull(false)
    @Column
    declare sectorId: number

    @BelongsTo(() => Sector, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare sector?: NonAttribute<Sector>

    @ForeignKey(() => CompanySize)
    @AllowNull(false)
    @Column
    declare companySizeId: number

    @BelongsTo(() => CompanySize, {
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare companySize?: NonAttribute<CompanySize>
}

export default Company;