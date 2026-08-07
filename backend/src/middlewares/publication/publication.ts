import type { NextFunction, Request, Response } from "express"
import { body } from "express-validator"

import { HttpError } from "../../utils/error"

import Publication from "../../models/publication/Publication"
import FavoritePublication from "../../models/publication/FavoritePublication"

import { publicationRepository } from "../../repositories/publication/Publication.repository"
import { RequestWithUserAndPublication } from "../../types/express/publication/publication"

declare global {
    namespace Express {
        interface Request {
            publication?: Publication,
            favoritePublication?: FavoritePublication
        }
    }
}

export const validatePublicationInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('content').trim().notEmpty().withMessage('El contenido es obligatorio').isLength({ max: 500 }).withMessage('Máximo 500 caracteres').run(req)
    await body('hideLikes').optional()
        .custom((value) => {
            if (typeof value === 'boolean') return true
            if (value === 'true' || value === 'false') return true
            throw new Error('hideLikes debe ser booleano')
        })
        .bail()
        .toBoolean()
        .run(req)

    await body('hideComments').optional()
        .custom((value) => {
            if (typeof value === 'boolean') return true
            if (value === 'true' || value === 'false') return true
            throw new Error('hideComments debe ser booleano')
        })
        .bail()
        .toBoolean()
        .run(req)
    next()
}

export const validatePublicationExists = async (req: Request<{ publicationPublicId: string }>, res: Response, next: NextFunction) => {
    const { publicationPublicId } = req.params
    try {
        const publication = await publicationRepository.findByPublicId(publicationPublicId)

        if (!publication) {
            throw new HttpError(404, "La publicación no existe")
        }

        req.publication = publication

        next()
    } catch (error) {
        next(error)
    }
}

export const validateHasAccessToPublication = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
    try {
        if (req.user.id !== req.publication.userId) {
            throw new HttpError(401, "Acción invalida")
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateFavoritePublicationExists = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
    const publicationId = req.publication.id
    const userId = req.user.id

    try {
        const favoritePublication = await publicationRepository.findFavoritePublication(userId, publicationId)

        if (favoritePublication) {
            req.favoritePublication = favoritePublication
        }

        next()
    } catch (error) {
        next(error)
    }
}


export const validateCommentsEnabled = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
    try {
        if (req.publication.hideComments) {
            throw new HttpError(403, "Los comentarios están deshabilitados en esta publicación")
        }

        next()
    } catch (error) {
        next(error)
    }
}

export const validateLikesEnabled = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
    try {
        if (req.publication.hideLikes) {
            throw new HttpError(403, "No puedes ver las reacciones de esta publicación")
        }

        next()
    } catch (error) {
        next(error)
    }
}