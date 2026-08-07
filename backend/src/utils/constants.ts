export const COMMENT_SCORE_WEIGHTS = {
    REACTION: 2,
    REPLY: 3,
} as const

export const PUBLICATION_SCORE_WEIGHTS = {
    REACTION: 1,
    COMMENT: 3,
    SAVED: 5,
} as const

export const BUCKET_THRESHOLDS = {
    VIRAL: 15,
    GOOD: 5,
} as const

export const NOTIFICATION_DEDUP_WINDOW_MS = 2 * 60 * 60 * 1000 // 2h

// Emails de notificaciones (outbox job)
export const NOTIFICATION_EMAIL_GRACE_MS = 3 * 60 * 1000 // 3 min: ventana para agrupar ráfagas y dar tiempo a que el user vea el contenido
export const NOTIFICATION_EMAIL_MAX_RETRIES = 3          // tras N intentos fallidos, la noti queda FAILED (no se reintenta más)
export const NOTIFICATION_EMAIL_BATCH_SIZE = 50          // notis procesadas por corrida del job

// Retención: el job diario borra notificaciones más viejas que estos días completos
export const NOTIFICATION_RETENTION_DAYS = 30