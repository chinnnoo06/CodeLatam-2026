import { Router } from "express";

import { auth } from "../../middlewares/auth";
import { requireRoleEntity } from "../../middlewares/requireRoleEntity";
import { NotificationController } from "../../controllers/social/Notification.controller";
import { validateHasAccessToNotification, validateNotificationExists, validateNotificationPreferencesInput } from "../../middlewares/social/notification";
import { handleInputErrors } from "../../middlewares/reqValidation";
import { param, query } from "express-validator";
const router = Router()

router.get('/',
    auth(["candidate", "company"]),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    query('unread').optional().isIn(['true', 'false']).withMessage('El filtro unread debe ser true o false'),
    handleInputErrors,
    NotificationController.getNotifications
)

router.get('/unread',
    auth(["candidate", "company"]),
    NotificationController.getUnreadNotificationsCount
)

router.put('/preferences',
    auth(["candidate", "company"]),
    requireRoleEntity(["candidate", "company"]),
    validateNotificationPreferencesInput,
    handleInputErrors,
    NotificationController.updateNotificationPreferences
)

router.get('/preferences',
    auth(["candidate", "company"]),
    requireRoleEntity(["candidate", "company"]),
    NotificationController.getNotificationPreferences
)

router.patch('/read-all',
    auth(["candidate", "company"]),
    NotificationController.markAllNotificationsAsRead
)

router.delete('/:id',
    auth(["candidate", "company"]),
    param('id').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validateNotificationExists({ optional: true }),
    validateHasAccessToNotification,
    NotificationController.deleteNotification
)

router.patch('/:id/read',
    auth(["candidate", "company"]),
    param('id').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validateNotificationExists(),
    validateHasAccessToNotification,
    NotificationController.markNotificationAsRead
)

export default router