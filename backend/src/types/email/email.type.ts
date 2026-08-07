import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"
import User from "../../models/user/User"
import { NotificationType } from "../enums/notification.enum"

export type EmailTokenData = {
    email: User['email'],
    name: Candidate['name'] | Company['name'],
    token: User['verificationToken']
}

// Datos que el outbox extrae de la notificación para armar el correo
export type NotificationEmailPayload = {
    email: User['email']
    recipientName: User['userName']
    actorName: User['userName']
    type: NotificationType
}
