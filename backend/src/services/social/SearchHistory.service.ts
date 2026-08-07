import SearchHistory from "../../models/social/SearchHistory";
import { followRepository } from "../../repositories/social/Follow.repository";
import { searchHistoryRepository } from "../../repositories/social/SeearchHistory.repository";

import { UserPayload } from "../../types/user/user.type";

import { HttpError } from "../../utils/error";

export class SearchHistoryService {

    static getSearchHistory = async (userId: UserPayload['id']) => {
        const searchItems = await searchHistoryRepository.getSearchHistory(userId)

        const userIds = searchItems.map(i => i.resultUser.id)

        const [followingRelations, followedByRelations, mutuaFollowlCounts] = await Promise.all([
            followRepository.getFollowRelations(userId, userIds),
            followRepository.getFollowedByRelations(userId, userIds),
            followRepository.getMutualFollowsCountRelations(userId, userIds)
        ]);

        const followingSet = new Set(followingRelations.map(r => r.followedId))
        const followedBySet = new Set(followedByRelations.map(r => r.followerId))
        const mutualMap = new Map(mutuaFollowlCounts.map(m => [m.followedId, m.mutualFollows]))

        const mappedSearchItems = searchItems.map(i => ({
            ...i,
            resultUser: {
                ...i.resultUser,
                mutualFollows: mutualMap.get(i.resultUser.id) ?? 0,
                followStatus: {
                    isFollowing: followingSet.has(i.resultUser.id),
                    isFollowedBy: followedBySet.has(i.resultUser.id)
                }
            }
        }));

        return mappedSearchItems
    }

    static addToSearchHistory = async (userId: UserPayload['id'], targetResultUserId: UserPayload['id']) => {        
        if (targetResultUserId === userId) {
            throw new HttpError(400, "No puedes agregarte a tu propio historial")
        }

        await searchHistoryRepository.upsertEntry(userId, targetResultUserId)

        // poda: mantener máximo 10 por usuario, borrando los más antiguos
        await searchHistoryRepository.trimToLimit(userId, 10)
    }

    static removeFromSearchHistory = async (searchHistoryItem: SearchHistory) => {
        await searchHistoryItem.destroy()
    }
}