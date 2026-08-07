import { Table, Column, Model, DataType, AllowNull, Default, Unique, HasOne } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import { UserRole } from '../../types/enums/user.enum'
import Candidate from './candidate/Candidate'
import Company from './Company'

@Table({
    tableName: 'User'
})

class User extends Model<InferAttributes<User>, InferCreationAttributes<User, {
    omit: 'candidate' | 'company'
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

    @Unique(true)
    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare email: string

    @Unique(true)
    @AllowNull(false)
    @Column({
        type: DataType.STRING(25),
        validate: {
            is: {
                args: /^[a-zA-Z0-9_.]+$/,
                msg: 'Solo se permiten letras (sin acentos), números, guion bajo y punto'
            }
        }
    })
    declare userName: string

    @AllowNull(false)
    @Column({
        type: DataType.STRING(100)
    })
    declare password: string

    @Default("defaultProfile.webp")
    @AllowNull(false)
    @Column({
        type: DataType.STRING(150)
    })
    declare profilePhoto: string

    @Default(false)
    @AllowNull(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isVerified: CreationOptional<boolean>

    @Unique(true)
    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare verificationToken: string | null


    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare verificationTokenExpiresAt: Date | null


    @AllowNull(true)
    @Column({
        type: DataType.STRING(255)
    })
    declare resetPasswordToken: CreationOptional<string | null>


    @AllowNull(true)
    @Column({
        type: DataType.DATE
    })
    declare resetPasswordTokenExpiresAt: CreationOptional<Date | null>

    @Unique(true)
    @AllowNull(true)
    @Column(DataType.STRING(100))
    declare newEmail: CreationOptional<string | null>


    @AllowNull(true)
    @Column(DataType.STRING(255))
    declare newEmailToken: CreationOptional<string | null>


    @AllowNull(true)
    @Column(DataType.DATE)
    declare newEmailTokenExpiresAt: CreationOptional<Date | null>

    @Default(0)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare strikes: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(
            'candidate',
            'company',
            'admin'
        )
    })
    declare role: UserRole

    @Default(true)
    @AllowNull(false)
    @Column({
        type: DataType.BOOLEAN
    })
    declare isAccountActive: CreationOptional<boolean>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    })
    declare publicationsCount: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    })
    declare followersCount: CreationOptional<number>

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    })
    declare followingCount: CreationOptional<number>

    @HasOne(() => Candidate)
    declare candidate?: NonAttribute<Candidate>

    @HasOne(() => Company)
    declare company?: NonAttribute<Company>
}

export default User;
