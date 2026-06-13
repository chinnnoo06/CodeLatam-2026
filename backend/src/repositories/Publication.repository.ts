import { CreationAttributes, Op, Sequelize, Transaction } from "sequelize"
import Publication from "../models/Publication"
import ImagePublication from "../models/ImagePublication"
import User from "../models/User"
import FavoritePublication from "../models/FavoritePublication"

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

    async getFullPublication(publicationId: Publication['id']) {
        return Publication.findOne({
            where: { id: publicationId },

            attributes: ["id", "publicId", "content", "hideLikes", "hideComments", "reactionsCount", "commentsCount", "createdAt"],

            include: [
                {
                    model: User,
                    as: "user",
                    attributes: ["id", "userName", "profilePhoto", "publicId", "role"]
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
    },

    async getProfilePublications(targetUserId: User['id'], limit: number, cursor: number | null) {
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
                    required: false,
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

    async createFavoritePublication(data: CreationAttributes<FavoritePublication>) {
        return FavoritePublication.create(data)
    },

    async findFavoritePublication(userId: FavoritePublication['userId'], publicationId: FavoritePublication['publicationId']) {
        return FavoritePublication.findOne({ where: { userId, publicationId } })
    },

    async getFavoritePublications(userId: FavoritePublication['userId'], limit: number, cursor: number | null) {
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
    }
}
