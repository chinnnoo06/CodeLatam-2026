import fs from "fs";
import path from "path";

import db from "../config/db";
import { UPLOADS_PATH } from "../config/env";

import FavoritePublication from "../models/FavoritePublication";
import Publication from "../models/Publication";
import User from "../models/User";

import { followRepository } from "../repositories/Follow.repository";
import { publicationRepository } from "../repositories/Publication.repository";
import { reactionRepository } from "../repositories/Reaction.repository";
import { userRepository } from "../repositories/User.repository";

import { MulterFiles } from "../types/multer/multer.type";
import { PublicationDto } from "../types/publication/publication.dto";
import { UserPayload } from "../types/user/user.type";

import { HttpError } from "../utils/error";
import { deleteAllUploadedFiles } from "../utils/files";

const imagesDir = path.resolve(UPLOADS_PATH, "publications");

export class PublicationService {

    static getProfilePublicationsService = async (targetUserPublicId: string, cursor: number | null, limit: number) => {
        const targetUser = await userRepository.findByPublicId(targetUserPublicId)

        if (!targetUser) throw new HttpError(404, "No existe el usuario del perfil")

        const publicationsList = await publicationRepository.getProfilePublications(targetUser.id, limit + 1, cursor)

        const hasMore = publicationsList.length > limit;

        const slicedPublications = publicationsList.slice(0, limit);

        const nextCursor: number | null = hasMore ? slicedPublications[slicedPublications.length - 1].id : null

        return {
            publications: slicedPublications,
            hasMore,
            nextCursor
        };
    }

    static getPublicationService = async (userId: User['id'], publicationId: Publication['id']) => {
        const publication = await publicationRepository.getFullPublication(publicationId)

        if (!publication) throw new HttpError(404, "La publicación no existe")

        if (!publication.user) throw new HttpError(500, "La publicación no tiene usuario asociado")

        const isAuthor = publication.user.id === userId

        const [
            followStatus,
            favoriteRecord,
            likeRecord
        ] = await Promise.all([
            followRepository.getFollowStatus(userId, publication.user.id),
            publicationRepository.findFavoritePublication(userId, publicationId),
            reactionRepository.findPublicationReaction(userId, publicationId)
        ])

        const isFavorite = !!favoriteRecord
        const isLiked = !!likeRecord

        return {
            ...publication.toJSON(),
            user: {
                ...publication.user.toJSON(),
                followStatus
            },
            isAuthor,
            isFavorite,
            isLiked
        }
    }

    static createPublicationService = async (data: PublicationDto, files: MulterFiles, userId: UserPayload['id']) => {
        const t = await db.transaction()

        try {
            if (!files?.publicationPhotos) {
                throw new HttpError(400, "Debe haber al menos una foto para la publicación")
            }

            const user = await userRepository.findById(userId)

            if (!user) throw new HttpError(404, 'No existe el usuario que quiere crear la publicación')

            const publication = await publicationRepository.createPublication({
                userId,
                content: data.content,
                hideLikes: data.hideLikes ?? false,
                hideComments: data.hideComments ?? false
            }, t)

            await Promise.all(
                files.publicationPhotos.map((file, index) =>
                    publicationRepository.createImagePublication({
                        publicationId: publication.id,
                        image: file.filename,
                        order: index
                    }, t)
                )
            );

            await user.increment({ publicationsCount: 1 }, { transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            deleteAllUploadedFiles(files);
            throw error
        }
    }

    static updatePublicationService = async (data: PublicationDto, publication: Publication) => {
        publication.content = data.content
        publication.hideLikes = data.hideLikes ?? false
        publication.hideComments = data.hideComments ?? false

        await publication.save()
    }

    static deletePublicationService = async (publication: Publication, userId: UserPayload['id']) => {
        const t = await db.transaction()

        try {
            const user = await userRepository.findById(userId)

            if (!user) throw new HttpError(404, 'No existe el usuario que quiere crear la publicación')

            const images = await publicationRepository.getImages(publication.id)

            await publication.destroy({ transaction: t })

            await user.decrement({ publicationsCount: 1 }, { transaction: t })

            await t.commit()

            images.forEach(image => {
                const filePath = path.join(imagesDir, image.image)
                console.log(filePath)
                try {
                    fs.unlinkSync(filePath)
                    console.log(`Imagen eliminada: ${image.image}`);
                } catch (err) {
                    console.error(`Error eliminando ${image.image}`)
                }
            })
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static getFavoritePublicationsService = async (userId: FavoritePublication['userId'], cursor: number | null, limit: number) => {
        const favoritesPublicationsList = await publicationRepository.getFavoritePublications(userId, limit + 1, cursor)

        const hasMore = favoritesPublicationsList.length > limit;

        const slicedPublications = favoritesPublicationsList.slice(0, limit);

        const lastPublication = slicedPublications[slicedPublications.length - 1]

        const favoritePublication = lastPublication?.favoritePublications?.[0]

        const nextCursor: number | null = hasMore && favoritePublication ? favoritePublication.id : null

        const mappedPublications: Partial<Publication>[] = slicedPublications.map(publication => ({
            id: publication.id,
            publicId: publication.publicId,
            userId: publication.userId,
            createdAt: publication.createdAt,
            imagesPublication: publication.imagesPublication
        }))

        return {
            publications: mappedPublications,
            hasMore,
            nextCursor
        };
    }

    static addToFavoritePublicationsService = async (userId: FavoritePublication['userId'], publicationId: FavoritePublication['publicationId']) => {
        await publicationRepository.createFavoritePublication({
            userId,
            publicationId
        })
    }

    static removeFromFavoritePublicationsService = async (favoritePublication: FavoritePublication) => {
        await favoritePublication.destroy()
    }
}