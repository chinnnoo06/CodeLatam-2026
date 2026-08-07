import { Op, Sequelize } from "sequelize"
import SearchHistory from "../../models/social/SearchHistory"
import { SearchHistoryItemQuery } from "../../types/social/searchHistory.type"
import User from "../../models/user/User"
import Candidate from "../../models/user/candidate/Candidate"
import Company from "../../models/user/Company"

export const searchHistoryRepository = {

    async findById(id: SearchHistory['id']) {
        return SearchHistory.findOne({ where: { id } })
    },

    async getSearchHistory(userId: number): Promise<SearchHistoryItemQuery[]> {
        const entries = await SearchHistory.findAll({
            where: { userId },
            order: [["updatedAt", "DESC"]],
            attributes: ["id"],   
            include: [
                {
                    model: User,
                    as: "resultUser",
                    required: true,
                    attributes: [
                        "id", "publicId", "userName", "profilePhoto", "role",
                        [Sequelize.literal(`
                        CASE
                            WHEN "resultUser"."role" = 'candidate'
                            THEN "resultUser->candidate"."name" || ' ' || "resultUser->candidate"."surname"
                            WHEN "resultUser"."role" = 'company'
                            THEN "resultUser->company"."name"
                        END
                    `), "name"]
                    ],
                    include: [
                        { model: Candidate, as: "candidate", attributes: [], required: false },
                        { model: Company, as: "company", attributes: [], required: false }
                    ]
                }
            ],
            subQuery: false
        })

        return entries.map(entry => entry.get({ plain: true })) as unknown as SearchHistoryItemQuery[]
    },

    async upsertEntry(userId: number, resultUserId: number) {
        // ¿ya existe esta entrada?
        const existing = await SearchHistory.findOne({
            where: { userId, resultUserId }
        })

        if (existing) {
            // "subir": actualizar updatedAt tocando el registro
            existing.changed('updatedAt', true)
            existing.set('updatedAt', new Date())
            await existing.save({ silent: false })
            return
        }

        // no existe: crear
        await SearchHistory.create({ userId, resultUserId })
    },

    async trimToLimit(userId: number, limit: number) {
        // ids de las entradas del usuario, ordenadas por recencia (más nuevas primero)
        const entries = await SearchHistory.findAll({
            where: { userId },
            order: [["updatedAt", "DESC"]],
            attributes: ["id"],
            raw: true
        })

        if (entries.length <= limit) return

        // las que sobran (de la posición 10 en adelante) se borran
        const idsToDelete = entries.slice(limit).map(e => e.id)

        await SearchHistory.destroy({
            where: { id: { [Op.in]: idsToDelete } }
        })
    }
}