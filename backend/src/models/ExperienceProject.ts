import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import WorkExperience from './WorkExperience'

@Table({
  tableName: 'ExperienceProject'
})
class ExperienceProject extends Model<InferAttributes<ExperienceProject>, InferCreationAttributes<ExperienceProject, {
  omit: 'workExperience'
}>> {
  @Column({
    primaryKey: true,
    autoIncrement: true,
    type: DataType.INTEGER
  })
  declare id: CreationOptional<number>

  @ForeignKey(() => WorkExperience)
  @AllowNull(false)
  @Column
  declare workExperienceId: number

  @BelongsTo(() => WorkExperience, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  })
  declare workExperience?: NonAttribute<WorkExperience>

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
}

export default ExperienceProject