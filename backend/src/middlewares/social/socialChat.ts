import type { NextFunction, Request, Response } from "express"

import { HttpError } from "../../utils/error"

import { UserPayload } from "../../types/user/user.type"
import { userRepository } from "../../repositories/user/User.repository"
import SocialChat from "../../models/social/socialChat/SocialChat"
import SocialMessage from "../../models/social/socialChat/SocialMessage"
import { socialChatRepository } from "../../repositories/social/SocialChat.repository"
import { RequestWithUserAndSocialChat, RequestWithUserAndSocialChatAndMessage, RequestWithUserAndTargetSocialChatUser } from "../../types/express/social/socialChat"

declare global {
    namespace Express {
        interface Request {
            targetSocialChatUser?: UserPayload,
            socialChat?: SocialChat,
            socialMessage?: SocialMessage
        }
    }
}

export const validateTargetSocialChatUserExists = async (req: Request<{ publicId: string }>, res: Response, next: NextFunction) => {
    const { publicId } = req.params
    try {
        const targetSocialChatUser = await userRepository.findByPublicId(publicId)

        if (!targetSocialChatUser) {
            throw new HttpError(404, "El usuario de la acción no existe")
        }

        req.targetSocialChatUser = targetSocialChatUser

        next()
    } catch (error) {
        next(error)
    }
}

export const validateNotSelfSocialChatAction = (req: RequestWithUserAndTargetSocialChatUser, res: Response, next: NextFunction) => {
    if (req.user.id === req.targetSocialChatUser.id) {
        throw new HttpError(400, "No puedes iniciar un chat contigo mismo")
    }

    next()
}

export const validateSocialChatExists = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    const { id } = req.params

    try {
        const socialChat = await socialChatRepository.findById(+id)

        if (!socialChat) {
            throw new HttpError(404, "El chat social no existe")
        }

        req.socialChat = socialChat

        next()
    } catch (error) {
        next(error)
    }
}

export const validateHasAccessToSocialChat = async (req: RequestWithUserAndSocialChat, res: Response, next: NextFunction) => {
    try {
        if ((req.user.id !== req.socialChat.firstUserId) && (req.user.id !== req.socialChat.secondUserId)) {
           throw new HttpError(401, "Acción inválida");
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateSocialMessageExists = async (req: Request<{ messageId: string }>, res: Response, next: NextFunction) => {
    const { messageId } = req.params

    try {
        const message = await socialChatRepository.findMessageById(+messageId)

        if (!message) {
            throw new HttpError(404, "El mensaje no existe")
        }

        req.socialMessage = message

        next()
    } catch (error) {
        next(error)
    }
}

export const validateSocialMessageBelongsToSocialChat = async (req: RequestWithUserAndSocialChatAndMessage, res: Response, next: NextFunction) => {
    try {
        if (req.socialMessage.socialChatId !== req.socialChat.id) {
            throw new HttpError(403, "El mensaje no pertenece al chat")
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateHasAccessToSocialMessage = async (req: RequestWithUserAndSocialChatAndMessage, res: Response, next: NextFunction) => {
    try {
        if (req.user.id !== req.socialMessage.senderId) {
            throw new HttpError(401, "Acción invalida")
        }

        next()
    } catch (error) {
        next(error)
    }
}

