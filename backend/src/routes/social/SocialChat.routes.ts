import { Router } from "express";
import { body, param, query } from "express-validator";
import { handleInputErrors } from "../../middlewares/reqValidation";
import { auth } from "../../middlewares/auth";
import { validateHasAccessToSocialChat, validateHasAccessToSocialMessage, validateNotSelfSocialChatAction, validateSocialChatExists, validateSocialMessageBelongsToSocialChat, validateSocialMessageExists, validateTargetSocialChatUserExists } from "../../middlewares/social/socialChat";
import { SocialChatController } from "../../controllers/social/SocialChat.controller";

const router = Router()

router.get('/',
    auth(["candidate", "company"]),
    SocialChatController.getChatList
)

router.get('/unread',
    auth(["candidate", "company"]),
    SocialChatController.getUnreadCount
)

router.post('/:publicId',
    auth(["candidate", "company"]),
    param('publicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateTargetSocialChatUserExists,
    validateNotSelfSocialChatAction,
    SocialChatController.findOrCreate
)

router.delete('/:id',
    auth(["candidate", "company"]),
    param('id').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validateSocialChatExists,
    validateHasAccessToSocialChat,
    SocialChatController.deleteChat
)

router.get('/:id/messages',
    auth(["candidate", "company"]),
    param('id').isInt({ min: 1 }).withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de página no válido'),
    handleInputErrors,
    validateSocialChatExists,
    validateHasAccessToSocialChat,
    SocialChatController.getChatMessages
)

router.post('/:id/messages',
    auth(["candidate", "company"]),
    param('id').isInt({ min: 1 }).withMessage('ID no válido'),
    body('content').notEmpty().withMessage('El contenido es obligatorio'),
    handleInputErrors,
    validateSocialChatExists,
    validateHasAccessToSocialChat,
    SocialChatController.sendMessage
)

router.delete('/:id/messages/:messageId',
    auth(["candidate", "company"]),
    param('id').isInt({ min: 1 }).withMessage('ID no válido'),
    param('messageId').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validateSocialChatExists,
    validateHasAccessToSocialChat,
    validateSocialMessageExists,
    validateSocialMessageBelongsToSocialChat,
    validateHasAccessToSocialMessage,
    SocialChatController.deleteMessage
)

export default router