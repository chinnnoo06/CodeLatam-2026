export enum EmailStatus {
    NONE = 'none',        // la notificación no requiere email (tipo sin correo o preferencia desactivada)
    PENDING = 'pending',  // requiere email y aún no se envía → lo toma el job
    SENT = 'sent',        // email enviado correctamente
    FAILED = 'failed',    // falló definitivamente tras agotar reintentos
}

export enum NotificationType {
    NEW_PUBLICATION = 'new_publication',                  // usuario seguido publicó
    NEW_VACANCY = 'new_vacancy',                          // empresa seguida publicó vacante
    PUBLICATION_COMMENT = 'publication_comment',          // comentario en tu publicación
    COMMENT_REPLY = 'comment_reply',                      // respuesta a tu comentario
    PUBLICATION_REACTION = 'publication_reaction',        // reacción a tu publicación
    COMMENT_REACTION = 'comment_reaction',                // reacción a tu comentario
    NEW_SOCIAL_MESSAGE = 'new_social_message',            // mensaje en chat social
    NEW_APPLICATION_MESSAGE = 'new_application_message',  // mensaje en chat de postulación
    NEW_APPLICATION = 'new_application',                  // nueva postulación (company)
    APPLICATION_STATUS_CHANGED = 'application_status_changed', // cambio de estatus (candidate)
    NEW_FOLLOW = 'new_follow',                            // alguien te siguió
}