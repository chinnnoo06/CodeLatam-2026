import { Table, Column, Model, DataType, AllowNull, ForeignKey, BelongsTo, Default } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional, NonAttribute } from "sequelize"
import User from '../../user/User'
import { NotificationType, EmailStatus } from '../../../types/enums/notification.enum'
import Publication from '../../publication/Publication'
import SocialChat from '../socialChat/SocialChat'
import Comment from '../../publication/comment/Comment'
import VacancyApplication from '../../vacancy/vacancyApplication/VacancyApplication'
import Vacancy from '../../vacancy/Vacancy'

@Table({
    tableName: 'Notification',
    indexes: [
        { fields: ['recipientId', 'isRead'] },
        { fields: ['recipientId', 'createdAt'] },
        { fields: ['recipientId', 'actorId', 'type', 'publicationId'] },
        { fields: ['emailStatus'], where: { emailStatus: EmailStatus.PENDING } },
    ]
})
class Notification extends Model<InferAttributes<Notification>, InferCreationAttributes<Notification, {
    omit: 'recipient' | 'actor' | 'publication' | 'comment' | 'socialChat' | 'vacancyApplication'
}>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @ForeignKey(() => User)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare recipientId: number

    @BelongsTo(() => User, {
        foreignKey: 'recipientId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    declare recipient?: NonAttribute<User>

    // quien generó el evento (null si algún día tienes notificaciones de sistema)
    @ForeignKey(() => User)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare actorId: number | null

    @BelongsTo(() => User, {
        foreignKey: 'actorId',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
    })
    declare actor?: NonAttribute<User>

    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(NotificationType))
    })
    declare type: NotificationType

    @ForeignKey(() => Publication)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare publicationId: number | null

    @BelongsTo(() => Publication, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare publication?: NonAttribute<Publication>

    @ForeignKey(() => Vacancy)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare vacancyId: number | null

    @BelongsTo(() => Vacancy, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare vacancy?: NonAttribute<Vacancy>

    @ForeignKey(() => Comment)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare commentId: number | null

    @BelongsTo(() => Comment, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare comment?: NonAttribute<Comment>

    @ForeignKey(() => SocialChat)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare socialChatId: number | null

    @BelongsTo(() => SocialChat, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare socialChat?: NonAttribute<SocialChat>

    @ForeignKey(() => VacancyApplication)
    @AllowNull(true)
    @Column({
        type: DataType.INTEGER
    })
    declare vacancyApplicationId: number | null

    @BelongsTo(() => VacancyApplication, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
    declare vacancyApplication?: NonAttribute<VacancyApplication>

    @Default(false)
    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    declare isRead: CreationOptional<boolean>

    @Default(EmailStatus.NONE)
    @AllowNull(false)
    @Column({
        type: DataType.ENUM(...Object.values(EmailStatus))
    })
    declare emailStatus: CreationOptional<EmailStatus>

    @Default(0)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    declare retryCount: CreationOptional<number>
}

export default Notification