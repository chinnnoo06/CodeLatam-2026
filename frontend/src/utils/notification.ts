import { Notification } from "@/schemas/social/notification/notification.schema"

// Ninguno de los dos switch lleva default a propósito: con el retorno anotado,
// TypeScript marca el caso faltante si se agrega un tipo nuevo al enum, en vez
// de dejarlo caer en un texto genérico o sin contenido sin que nadie se entere.
export const getNotificationText = (notification: Notification): string => {
    const actor = notification.actor?.userName ?? "Alguien"

    switch (notification.type) {
        case "new_publication":
            return `${actor} compartió una nueva publicación`

        case "new_vacancy":
            return `${actor} publicó una nueva vacante`

        case "publication_comment":
            return `${actor} comentó tu publicación`

        case "comment_reply":
            return `${actor} respondió a tu comentario`

        case "publication_reaction":
            return `A ${actor} le gustó tu publicación`

        case "comment_reaction":
            return `A ${actor} le gustó tu comentario`

        case "new_social_message":
            return `${actor} te envió un mensaje`

        case "new_application_message":
            return `${actor} te envió un mensaje sobre una postulación`

        case "new_application":
            return `${actor} se postuló a tu vacante`

        case "application_status_changed":
            return `Cambió el estado de tu postulación`

        case "new_follow":
            return `${actor} empezó a seguirte`
    }
}

// El detalle de la entidad relacionada: contenido si es publicación o comentario,
// título si es vacante. Cada tipo puebla una sola FK en el backend, así que la
// relación disponible depende del tipo.
export const getNotificationContent = (notification: Notification): string | null => {
    switch (notification.type) {
        case "new_publication":
        case "publication_reaction":
            return notification.publication?.content ?? null

        case "publication_comment":
        case "comment_reply":
        case "comment_reaction":
            return notification.comment?.content ?? null

        case "new_vacancy":
            return notification.vacancy?.title ?? null

        case "new_application":
        case "new_application_message":
        case "application_status_changed":
            return notification.vacancyApplication?.vacancy?.title ?? null

        // Solo trae socialChatId, sin relación que mostrar.
        case "new_social_message":
            return null

        case "new_follow":
            return null
    }
}
