import { transporter } from "../config/nodemailer"
import { FRONTEND_URL } from "../config/env"
import { NotificationType } from "../types/enums/notification.enum"
import { NotificationEmailPayload } from "../types/email/email.type"

const buildContent = (type: NotificationType, actorName: string): { subject: string; intro: string } => {
    switch (type) {
        case NotificationType.NEW_VACANCY:
            return { subject: "Nueva vacante de una empresa que sigues", intro: `${actorName} publicó una nueva vacante.` }
        case NotificationType.NEW_APPLICATION:
            return { subject: "Nueva postulación a tu vacante", intro: `${actorName} se postuló a una de tus vacantes.` }
        case NotificationType.APPLICATION_STATUS_CHANGED:
            return { subject: "Actualización de tu postulación", intro: `${actorName} actualizó el estatus de tu postulación.` }
        case NotificationType.NEW_SOCIAL_MESSAGE:
            return { subject: "Tienes un nuevo mensaje", intro: `${actorName} te envió un mensaje.` }
        case NotificationType.NEW_APPLICATION_MESSAGE:
            return { subject: "Nuevo mensaje en una postulación", intro: `${actorName} te envió un mensaje en el chat de una postulación.` }
        default:
            return { subject: "Tienes una nueva notificación", intro: `${actorName} interactuó contigo.` }
    }
}

export class NotificationEmails {
    static sendNotificationEmail = async ({ email, recipientName, actorName, type }: NotificationEmailPayload) => {
        const { subject, intro } = buildContent(type, actorName)

        await transporter.sendMail({
            from: 'CODELATAM <adming@codelatam.net>',
            to: email,
            subject: `CODELATAM - ${subject}`,
            text: `CODELATAM - ${subject}`,
            html: `
            <div style="padding:40px; font-family: Arial, Helvetica, sans-serif;">
                <div style="max-width:600px; margin:0 auto; background:white; border-radius:10px; overflow:hidden; box-shadow:0 5px 15px rgba(0,0,0,0.2);">

                    <!-- HEADER -->
                    <div style="background:#0B1C26; color:white; padding:25px; text-align:center; font-size:26px; font-weight:bold; letter-spacing:1px;">
                        <span style="color:white;">CODE</span><span style="color:#F2A922;">MX</span>
                    </div>

                    <!-- CONTENT -->
                    <div style="padding:30px; color:#333;">
                        <h2 style="margin-top:0;">Hola ${recipientName}</h2>

                        <p>${intro}</p>

                        <div style="text-align:center; margin:30px 0;">
                            <a href="${FRONTEND_URL}"
                            style="background:#F2A922; color:#0B1C26; padding:12px 25px; text-decoration:none; border-radius:6px; font-weight:bold; display:inline-block;">
                                Ver en CODELATAM
                            </a>
                        </div>

                        <p style="margin-top:30px; color:#555;">
                            Puedes desactivar estos correos desde tu configuración de notificaciones en CODELATAM.
                        </p>
                    </div>

                    <!-- FOOTER -->
                    <div style="background:#0B1C26; padding:15px; text-align:center; font-size:12px; color:white;">
                        © <span style="color:white;">CODE</span><span style="color:#F2A922;">MX</span>
                    </div>

                </div>
            </div>
            `
        })
    }
}
