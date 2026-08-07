import fs from "fs";
import path from "path";

import db from "../../config/db";
import { UPLOADS_PATH } from "../../config/env";

import FavoritePublication from "../../models/publication/FavoritePublication";
import Publication from "../../models/publication/Publication";
import User from "../../models/user/User";

import { followRepository } from "../../repositories/social/Follow.repository";
import { publicationRepository } from "../../repositories/publication/Publication.repository";
import { reactionRepository } from "../../repositories/publication/Reaction.repository";
import { userRepository } from "../../repositories/user/User.repository";

import { NotificationService } from "../social/notification/Notification.service";

import { MulterFiles } from "../../types/multer/multer.type";
import { PublicationDto } from "../../types/publication/publication.dto";
import { UserPayload } from "../../types/user/user.type";

import { HttpError } from "../../utils/error";
import { deleteAllUploadedFiles } from "../../utils/files";
import { BUCKET_THRESHOLDS, PUBLICATION_SCORE_WEIGHTS } from "../../utils/constants";
import { FeedPublicationQuery } from "../../types/publication/publication.type";

const imagesDir = path.resolve(UPLOADS_PATH, "publications");

export class PublicationService {

    static enrichPublicationsForUser = async (userId: UserPayload['id'], publications: FeedPublicationQuery[]) => {
        if (publications.length === 0) return []

        const publicationIds = publications.map(p => p.id)
        const authorIds = [...new Set(publications.map(p => p.user.id))]

        const [favorites, reactions, followingRelations, followedByRelations] = await Promise.all([
            publicationRepository.getFavortesPublicationsRelations(userId, publicationIds),
            reactionRepository.getPublicationReactionsRelations(userId, publicationIds),
            followRepository.getFollowRelations(userId, authorIds),
            followRepository.getFollowedByRelations(userId, authorIds),
        ])

        const favoriteSet = new Set(favorites.map(f => f.publicationId))
        const reactionSet = new Set(reactions.map(r => r.publicationId))
        const followingSet = new Set(followingRelations.map(r => r.followedId))
        const followedBySet = new Set(followedByRelations.map(r => r.followerId))

        return publications.map(({ relevanceScore, ...pub }) => ({
            ...pub,
            user: {
                ...pub.user,
                followStatus: {
                    isFollowing: followingSet.has(pub.user.id),
                    isFollowedBy: followedBySet.has(pub.user.id)
                }
            },
            isAuthor: pub.user.id === userId,
            isFavorite: favoriteSet.has(pub.id),
            isLiked: reactionSet.has(pub.id),
        }))
    }

    static getFeedPublications = async (userId: UserPayload['id'], followingCursorId: number | null,
        followingCursorBucket: number | null, notFollowingCursorId: number | null, notFollowingCursorBucket: number | null, limit: number) => {

        const [followingPublicationsList, notFollowingPublicationsList] = await Promise.all([
            publicationRepository.getFeedPublicationsQuery("following", userId, followingCursorId, followingCursorBucket, limit + 1),
            publicationRepository.getFeedPublicationsQuery("notFollowing", userId, notFollowingCursorId, notFollowingCursorBucket, limit + 1)
        ])

        const getBucket = (score: number): number => {
            if (score >= BUCKET_THRESHOLDS.VIRAL) return 3
            if (score >= BUCKET_THRESHOLDS.GOOD) return 2
            return 1
        }

        const hasMoreFollowing = followingPublicationsList.length > limit
        const slicedFollowing = followingPublicationsList.slice(0, limit)
        const lastFollowing = slicedFollowing[slicedFollowing.length - 1]
        const nextCursorFollowing = hasMoreFollowing && lastFollowing
            ? { id: lastFollowing.id, bucket: getBucket(lastFollowing.relevanceScore) }
            : null

        // tramo notFollowing
        const hasMoreNotFollowing = notFollowingPublicationsList.length > limit
        const slicedNotFollowing = notFollowingPublicationsList.slice(0, limit)
        const lastNotFollowing = slicedNotFollowing[slicedNotFollowing.length - 1]
        const nextCursorNotFollowing = hasMoreNotFollowing && lastNotFollowing
            ? { id: lastNotFollowing.id, bucket: getBucket(lastNotFollowing.relevanceScore) }
            : null


        // enriquecer ambos tramos en paralelo (isFavorite, isLiked, followStatus, isAuthor)
        const [enrichedFollowing, enrichedNotFollowing] = await Promise.all([
            PublicationService.enrichPublicationsForUser(userId, slicedFollowing),
            PublicationService.enrichPublicationsForUser(userId, slicedNotFollowing)
        ])

        const deprioritizeInteracted = (pubs: typeof enrichedFollowing) =>
            [...pubs].sort((a, b) => Number(a.isLiked || a.isFavorite) - Number(b.isLiked || b.isFavorite))


        return {
            following: {
                publications: deprioritizeInteracted(enrichedFollowing),
                hasMore: hasMoreFollowing,
                nextCursor: nextCursorFollowing
            },
            notFollowing: {
                publications: deprioritizeInteracted(enrichedNotFollowing),
                hasMore: hasMoreNotFollowing,
                nextCursor: nextCursorNotFollowing
            }
        }
    }

    static getProfilePublications = async (targetUserPublicId: string, cursor: number | null, limit: number) => {
        const targetUser = await userRepository.findByPublicId(targetUserPublicId)

        if (!targetUser) throw new HttpError(404, "No existe el usuario del perfil")

        const publicationsList = await publicationRepository.getProfilePublicationsQuery(targetUser.id, limit + 1, cursor)

        const hasMore = publicationsList.length > limit;

        const slicedPublications = publicationsList.slice(0, limit);

        const nextCursor: number | null = hasMore ? slicedPublications[slicedPublications.length - 1].id : null

        return {
            publications: slicedPublications,
            hasMore,
            nextCursor
        };
    }

    static getPublication = async (userId: User['id'], publicationId: Publication['id']) => {
        const publication = await publicationRepository.getFullPublicationQuery(publicationId)

        if (!publication) throw new HttpError(404, "La publicación no existe")

        if (!publication.user) throw new HttpError(500, "La publicación no tiene usuario asociado")

        const isAuthor = publication.user.id === userId

        const [
            followStatus,
            favoriteRecord,
            likeRecord
        ] = await Promise.all([
            followRepository.getFollowStatusQuery(userId, publication.user.id),
            publicationRepository.findFavoritePublication(userId, publicationId),
            reactionRepository.findPublicationReaction(userId, publicationId)
        ])

        const isFavorite = !!favoriteRecord
        const isLiked = !!likeRecord

        return {
            ...publication,
            user: {
                ...publication.user,
                followStatus
            },
            isAuthor,
            isFavorite,
            isLiked
        }
    }

    static createPublication = async (data: PublicationDto, files: MulterFiles, userId: UserPayload['id']) => {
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

            await NotificationService.notifyFollowersOnNewPublication(userId, publication.id, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            deleteAllUploadedFiles(files);
            throw error
        }
    }

    static updatePublication = async (data: PublicationDto, publication: Publication) => {
        publication.content = data.content
        publication.hideLikes = data.hideLikes ?? false
        publication.hideComments = data.hideComments ?? false

        await publication.save()
    }

    static deletePublication = async (publication: Publication, userId: UserPayload['id']) => {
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

    static getFavoritePublications = async (userId: FavoritePublication['userId'], cursor: number | null, limit: number) => {
        const favoritesPublicationsList = await publicationRepository.getFavoritePublicationsQuery(userId, limit + 1, cursor)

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

    static addToFavoritePublications = async (userId: FavoritePublication['userId'], publication: Publication) => {
        const t = await db.transaction()

        try {
            await publicationRepository.createFavoritePublication({
                userId,
                publicationId: publication.id
            }, t)

            await publication.increment({ savedCount: 1, relevanceScore: PUBLICATION_SCORE_WEIGHTS.SAVED }, { transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static removeFromFavoritePublications = async (publication: Publication, favoritePublication: FavoritePublication) => {
        const t = await db.transaction()

        try {
            await favoritePublication.destroy({ transaction: t })

            await publication.decrement({ savedCount: 1, relevanceScore: PUBLICATION_SCORE_WEIGHTS.SAVED }, { transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }
}