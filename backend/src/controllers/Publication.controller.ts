import type { NextFunction, Request, Response } from "express";

import { PublicationService } from "../services/Publication.service";

import { CursorPaginationQuery } from "../types/common/common.dto";
import { RequestWithUser, RequestWithUserAndPublication } from "../types/express/request";
import { MulterFiles } from "../types/multer/multer.type";
import { PublicationDto } from "../types/publication/publication.dto";

export class PublicationController {

    static getProfilePublications = async (req: Request<{ publicId: string }, {}, {}, CursorPaginationQuery>, res: Response, next: NextFunction) => {
        const targetUserPublicId = req.params.publicId
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 10

        try {
            const data = await PublicationService.getProfilePublicationsService(targetUserPublicId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getPublication = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const publicationId = req.publication.id
        const userId = req.user.id

        try {
            const data = await PublicationService.getPublicationService(userId, publicationId)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static createPublication = async (req: RequestWithUser<{}, {}, PublicationDto>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const data = req.body
        const files = req.files as MulterFiles;

        try {
            await PublicationService.createPublicationService(data, files, userId)

            return res.status(201).json({ message: "Publicación creada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updatePublication = async (req: RequestWithUserAndPublication<{}, {}, PublicationDto>, res: Response, next: NextFunction) => {
        const publication = req.publication
        const data = req.body

        try {
            await PublicationService.updatePublicationService(data, publication)

            return res.status(201).json({ message: "Publicación actualizada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deletePublication = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const publication = req.publication

        try {
            await PublicationService.deletePublicationService(publication, userId)

            return res.status(201).json({ message: "Publicación eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static getFavoritePublications = async (req: RequestWithUser<{}, {}, {}, CursorPaginationQuery>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 10

        try {
            const data = await PublicationService.getFavoritePublicationsService(userId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static addToFavoritePublications = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const publicationId = req.publication.id

        try {
            if (!req.favoritePublication) {
                await PublicationService.addToFavoritePublicationsService(userId, publicationId)
                return res.status(201).json({ message: "Publicación agregada a favoritos correctamente" });
            }

            return res.status(200).json({ message: "La publicación ya estaba en favoritos" });
        } catch (error) {
            next(error)
        }
    }

    static removeFromFavoritePublications = async (req: Request, res: Response, next: NextFunction) => {
        const favoritePublication = req.favoritePublication

        try {
            if (favoritePublication) {
                await PublicationService.removeFromFavoritePublicationsService(favoritePublication)
                return res.status(200).json({ message: "Publicación eliminada de favoritos correctamente" });
            }

            return res.status(200).json({ message: "La publicación ya no estaba en favoritos" });
        } catch (error) {
            next(error)
        }
    }
}