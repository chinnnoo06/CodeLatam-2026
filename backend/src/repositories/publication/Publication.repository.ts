import { CreationAttributes, Op, Sequelize, Transaction } from "sequelize"
import Publication from "../../models/publication/Publication"
import ImagePublication from "../../models/publication/ImagePublication"
import User from "../../models/user/User"
import FavoritePublication from "../../models/publication/FavoritePublication"
import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"
import { FeedPublicationQuery, PublicationQuery } from "../../types/publication/publication.type"
import { BUCKET_THRESHOLDS } from "../../utils/constants"
import { UserPayload } from "../../types/user/user.type"

export const publicationRepository = {

    async createPublication(data: CreationAttributes<Publication>, transaction?: Transaction) {
        return Publication.create(data, { transaction })
    },

    async findByPublicId(publicId: Publication['publicId']) {
        return Publication.findOne({ where: { publicId } })
    },

    async getPublicationsCount(userId: Publication['userId']) {
        return Publication.count({
            where: { userId }
        })
    },

    async getFeedPublicationsQuery(tramo: "following" | "notFollowing", userId: UserPayload['id'], cursorId: number | null, cursorBucket: number | null, limit: number): Promise<FeedPublicationQuery[]> {
        const bucketExpr = `
            CASE
                WHEN "Publication"."relevanceScore" >= ${BUCKET_THRESHOLDS.VIRAL} THEN 3
                WHEN "Publication"."relevanceScore" >= ${BUCKET_THRESHOLDS.GOOD}  THEN 2
                ELSE 1
            END
        `

        const hasCursor = cursorId !== null && cursorBucket !== null

        const followedSubquery = `(SELECT "followedId" FROM "Follow" WHERE "followerId" = ${userId})`

        const userFilter = tramo === "following"
            ? { userId: { [Op.in]: Sequelize.literal(followedSubquery) } }
            : { userId: { [Op.notIn]: Sequelize.literal(followedSubquery),  [Op.ne]: userId } }

        const publications = await Publication.findAll({
            where: {
                ...userFilter,
                ...(hasCursor && {
                    [Op.and]: [
                        Sequelize.literal(`(
                        (${bucketExpr}) < ${cursorBucket}
                        OR ((${bucketExpr}) = ${cursorBucket} AND "Publication"."id" < ${cursorId})
                    )`)
                    ]
                })
            },
            limit,
            order: [
                [Sequelize.literal(`(${bucketExpr})`), "DESC"],
                ["id", "DESC"]
            ],
            attributes: ["id", "publicId", "content", "hideLikes", "hideComments", "reactionsCount", "commentsCount", "relevanceScore", "createdAt"],
            subQuery: false,
            include: [
                {
                    model: User,
                    as: "user",
                    attributes: ["id", "userName", "profilePhoto", "publicId", "role", [
                        Sequelize.literal(`
                            CASE 
                                WHEN "user"."role" = 'candidate' 
                                THEN "user->candidate"."name" || ' ' || "user->candidate"."surname"
                                WHEN "user"."role" = 'company'
                                THEN "user->company"."name"
                            END
                        `),
                        "name"
                    ]],
                    include: [
                        { model: Candidate, attributes: [] },
                        { model: Company, attributes: [] }
                    ]
                },

                {
                    model: ImagePublication,
                    as: "imagesPublication",
                    attributes: ["image", "order"],
                    separate: true,
                    order: [["order", "ASC"]]
                }
            ]
        })

        return publications.map(publication => publication.get({ plain: true })) as unknown as FeedPublicationQuery[]
    },

    async getFullPublicationQuery(publicationId: Publication['id']): Promise<PublicationQuery | null> {
        const publication = await Publication.findOne({
            where: { id: publicationId },

            attributes: ["id", "publicId", "content", "hideLikes", "hideComments", "reactionsCount", "commentsCount", "createdAt"],

            include: [
                {
                    model: User,
                    as: "user",
                    attributes: ["id", "userName", "profilePhoto", "publicId", "role", [
                        Sequelize.literal(`
                            CASE 
                                WHEN "user"."role" = 'candidate' 
                                THEN "user->candidate"."name" || ' ' || "user->candidate"."surname"
                                WHEN "user"."role" = 'company'
                                THEN "user->company"."name"
                            END
                        `),
                        "name"
                    ]],
                    include: [
                        { model: Candidate, attributes: [] },
                        { model: Company, attributes: [] }
                    ]
                },

                {
                    model: ImagePublication,
                    as: "imagesPublication",
                    attributes: ["image", "order"],
                    separate: true,
                    order: [["order", "ASC"]]
                }
            ]
        })


        if (!publication) return null

        return publication.get({ plain: true }) as unknown as PublicationQuery
    },

    async getProfilePublicationsQuery(targetUserId: User['id'], limit: number, cursor: number | null) {  //type
        return Publication.findAll({
            where: {
                userId: targetUserId,
                ...(cursor !== null && {
                    id: {
                        [Op.lt]: cursor
                    }
                })
            },
            limit,
            order: [["id", "DESC"]],
            attributes: {
                exclude: ["content", "hideLikes", "hideComments", "createdAt", "updatedAt"]
            },
            include: [
                {
                    model: ImagePublication,
                    as: "imagesPublication",
                    attributes: ["image", "order"],
                    separate: true,
                    order: [["order", "ASC"]]
                }
            ]
        })
    },

    async createImagePublication(
        data: CreationAttributes<ImagePublication>,
        transaction?: Transaction
    ) {
        return ImagePublication.create(data, { transaction })
    },

    async getImages(publicationId: ImagePublication['publicationId']) {
        return ImagePublication.findAll({
            where: { publicationId },
            attributes: ["image", "order"],
            order: [["order", "ASC"]]
        })
    },

    async createFavoritePublication(data: CreationAttributes<FavoritePublication>, transaction?: Transaction) {
        return FavoritePublication.create(data, { transaction })
    },

    async findFavoritePublication(userId: FavoritePublication['userId'], publicationId: FavoritePublication['publicationId']) {
        return FavoritePublication.findOne({ where: { userId, publicationId } })
    },

    async getFavoritePublicationsQuery(userId: FavoritePublication['userId'], limit: number, cursor: number | null) { //type
        return Publication.findAll({
            limit,
            attributes: {
                exclude: ["content", "hideLikes", "hideComments", "updatedAt"]
            },
            include: [
                {
                    model: FavoritePublication,
                    as: "favoritePublications",
                    required: true,
                    where: {
                        userId,
                        ...(cursor !== null && {
                            id: {
                                [Op.lt]: cursor
                            }
                        })
                    },
                    attributes: ["id"]
                },
                {
                    model: ImagePublication,
                    as: "imagesPublication",
                    required: false,
                    attributes: ["image", "order"]
                }
            ],
            order: [
                [
                    { model: FavoritePublication, as: "favoritePublications" },
                    "id",
                    "DESC"
                ],
                [
                    { model: ImagePublication, as: "imagesPublication" },
                    "order",
                    "ASC"
                ]
            ]
        });
    },

    async getFavortesPublicationsRelations(currentUserId: User['id'], publicationsIds: number[]) {
        return FavoritePublication.findAll({
            where: {
                userId: currentUserId,
                publicationId: { [Op.in]: publicationsIds }
            }
        })
    },
}
