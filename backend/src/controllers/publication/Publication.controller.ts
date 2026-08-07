import type { NextFunction, Request, Response } from "express";

import { PublicationService } from "../../services/publication/Publication.service";

import { CursorPaginationQueryParams } from "../../types/common/common.dto";
import { MulterFiles } from "../../types/multer/multer.type";
import { FeedCursorQueryParams, PublicationDto } from "../../types/publication/publication.dto";
import { RequestWithUserAndPublication } from "../../types/express/publication/publication";
import { RequestWithUser } from "../../types/express/user/user";

export class PublicationController {

    static getFeedPublications = async (req: RequestWithUser<{}, {}, {}, FeedCursorQueryParams>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const followingCursorId = req.query.followingCursorId !== undefined ? Number(req.query.followingCursorId) : null
        const followingCursorBucket = req.query.followingCursorBucket !== undefined ? Number(req.query.followingCursorBucket) : null
        const notFollowingCursorId = req.query.notFollowingCursorId !== undefined ? Number(req.query.notFollowingCursorId) : null
        const notFollowingCursorBucket = req.query.notFollowingCursorBucket !== undefined ? Number(req.query.notFollowingCursorBucket) : null
        const limit = 20

        try {
            const data = await PublicationService.getFeedPublications(
                userId, followingCursorId, followingCursorBucket, notFollowingCursorId, notFollowingCursorBucket, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getProfilePublications = async (req: Request<{ publicId: string }, {}, {}, CursorPaginationQueryParams>, res: Response, next: NextFunction) => {
        const targetUserPublicId = req.params.publicId
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 10

        try {
            const data = await PublicationService.getProfilePublications(targetUserPublicId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getPublication = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const publicationId = req.publication.id
        const userId = req.user.id

        try {
            const data = await PublicationService.getPublication(userId, publicationId)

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
            await PublicationService.createPublication(data, files, userId)

            return res.status(201).json({ message: "Publicación creada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updatePublication = async (req: RequestWithUserAndPublication<{}, {}, PublicationDto>, res: Response, next: NextFunction) => {
        const publication = req.publication
        const data = req.body

        try {
            await PublicationService.updatePublication(data, publication)

            return res.status(201).json({ message: "Publicación actualizada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deletePublication = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const publication = req.publication

        try {
            await PublicationService.deletePublication(publication, userId)

            return res.status(201).json({ message: "Publicación eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static getFavoritePublications = async (req: RequestWithUser<{}, {}, {}, CursorPaginationQueryParams>, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
        const limit = 10

        try {
            const data = await PublicationService.getFavoritePublications(userId, cursor, limit)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static addToFavoritePublications = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const userId = req.user.id
        const publication = req.publication

        try {
            if (!req.favoritePublication) {
                await PublicationService.addToFavoritePublications(userId, publication)
                return res.status(201).json({ message: "Publicación agregada a favoritos correctamente" });
            }

            return res.status(200).json({ message: "La publicación ya estaba en favoritos" });
        } catch (error) {
            next(error)
        }
    }

    static removeFromFavoritePublications = async (req: RequestWithUserAndPublication, res: Response, next: NextFunction) => {
        const publication = req.publication
        const favoritePublication = req.favoritePublication

        try {
            if (favoritePublication) {
                await PublicationService.removeFromFavoritePublications(publication, favoritePublication)
                return res.status(200).json({ message: "Publicación eliminada de favoritos correctamente" });
            }

            return res.status(200).json({ message: "La publicación ya no estaba en favoritos" });
        } catch (error) {
            next(error)
        }
    }
}