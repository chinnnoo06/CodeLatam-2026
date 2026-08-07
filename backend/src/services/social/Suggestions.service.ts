import Candidate from "../../models/user/candidate/Candidate";
import { catalogRepository } from "../../repositories/Catalog.repository";
import { followRepository } from "../../repositories/social/Follow.repository";
import { candidateRepository } from "../../repositories/user/candidate/Candidate.repository";
import { companyRepository } from "../../repositories/user/Company.repository";
import { userRepository } from "../../repositories/user/User.repository";
import { vacancyRepository } from "../../repositories/vacancy/Vacancy.repository";
import { CandidateUserSuggestionByEntityQuery } from "../../types/user/candidate/candidate.type";
import { UserPayload } from "../../types/user/user.type";

export class SuggestionsService {

    static mapCandidateSuggestions = async (users: CandidateUserSuggestionByEntityQuery[], followedBySet: Set<number>) => {
        return users.map(u => ({
            ...u,
            followStatus: {
                isFollowedBy: followedBySet.has(u.id),
                isFollowing: false
            }
        }))
    }

    static getCandidatesSuggestionsByField = async (userId: Candidate["userId"], type: "university" | "state", value: number) => {
        const candidatesUsers = await candidateRepository.getSuggestionsByFieldQuery(userId, value, 20, type)

        const userIds = candidatesUsers.map(u => u.id)
        const followedByRelations = await followRepository.getFollowedByRelations(userId, userIds)
        const followedBySet = new Set(followedByRelations.map(r => r.followerId))

        return SuggestionsService.mapCandidateSuggestions(candidatesUsers, followedBySet)
    }

    static getUsersByUniversitySuggestions = async (userId: Candidate['userId'], universityId: Candidate['universityId']) => {
        const excludedUniversityIds = [54, 55] // OTRA, NO ESTUDIO

        if (excludedUniversityIds.includes(universityId)) {
            return { candidatesUsers: [], university: null }
        }

        const [candidatesUsers, university] = await Promise.all([
            SuggestionsService.getCandidatesSuggestionsByField(userId, "university", universityId),
            catalogRepository.findUniversityById(universityId)
        ])

        return { candidatesUsers, university }
    }

    static getUsersByStateSuggestions = async (userId: UserPayload['id'], stateId: Candidate['stateId']) => {
        const [candidatesUsers, state] = await Promise.all([
            SuggestionsService.getCandidatesSuggestionsByField(userId, "state", stateId),
            catalogRepository.findStateById(stateId)
        ])

        return { candidatesUsers, state }
    }

    static getCandidatesSuggestions = async (userId: UserPayload['id'], cursor: number | null, limit: number) => {
        const candidatesUsersList = await candidateRepository.getCandidatesSuggestionsQuery(userId, cursor, limit + 1)

        const hasMore = candidatesUsersList.length > limit;

        const slicedCandidatesUsers = candidatesUsersList.slice(0, limit);

        const userIds = slicedCandidatesUsers.map(c => c.user.id)

        const [followedByRelations, mutualCounts] = await Promise.all([
            followRepository.getFollowedByRelations(userId, userIds),
            followRepository.getMutualFollowsCountRelations(userId, userIds)
        ])

        const followedBySet = new Set(followedByRelations.map(r => r.followerId))
        const mutualMap = new Map(mutualCounts.map(m => [m.followedId, m.mutualFollows]))

        const normalized = slicedCandidatesUsers.map(c => ({
            ...c.user,
            mutualFollows: mutualMap.get(c.user.id) ?? 0,
        }))

        const nextCursor = hasMore ? slicedCandidatesUsers[slicedCandidatesUsers.length - 1].rank : null

        const candidatesUsers = await SuggestionsService.mapCandidateSuggestions(normalized, followedBySet)

        return {
            candidatesUsers,
            hasMore,
            nextCursor
        }
    }

    static getCompaniesSuggestions = async (userId: UserPayload['id'], cursor: number | null, limit: number) => {
        const companiesUsersList = await companyRepository.getCompaniesSuggestionsQuery(userId, cursor, limit + 1)

        const hasMore = companiesUsersList.length > limit;

        const slicedCompaniesUsers = companiesUsersList.slice(0, limit);

        const companyIds = slicedCompaniesUsers.map(c => c.user.companyId)
        const companyUserIds = slicedCompaniesUsers.map(c => c.user.id)

        const [activeCounts, followedByRelations, mutuaFollowlCounts] = await Promise.all([
            vacancyRepository.getActiveVacanciesCount(companyIds),
            followRepository.getFollowedByRelations(userId, companyUserIds),
            followRepository.getMutualFollowsCountRelations(userId, companyUserIds)
        ])

        const countMap = new Map(activeCounts.map(c => [c.companyId, c.activeCount]))
        const followedBySet = new Set(followedByRelations.map(r => r.followerId))
        const mutualMap = new Map(mutuaFollowlCounts.map(m => [m.followedId, m.mutualFollows]))

        const companiesUsers = slicedCompaniesUsers.map(c => ({
            ...c.user,
            mutualFollows: mutualMap.get(c.user.id) ?? 0,
            activeVacanciesCount: countMap.get(c.user.companyId) ?? 0,
            followStatus: {
                isFollowedBy: followedBySet.has(c.user.id),
                isFollowing: false
            }
        }))

        const nextCursor = hasMore ? slicedCompaniesUsers[slicedCompaniesUsers.length - 1].rank : null

        return {
            companiesUsers,
            hasMore,
            nextCursor
        }
    }

    static getTopUsersSuggestions = async (userId: UserPayload['id']) => {
        const users = await userRepository.getTopUserSuggestionsQuery(userId, 20)

        const userIds = users.map(u => u.id)
        const companyIds = users.filter(u => u.role === 'company' && u.companyId !== null).map(u => u.companyId as number)

        const [followedByRelations, activeCounts] = await Promise.all([
            followRepository.getFollowedByRelations(userId, userIds),
            companyIds.length > 0 ? vacancyRepository.getActiveVacanciesCount(companyIds) : Promise.resolve([])
        ])

        const countMap = new Map(activeCounts.map(c => [c.companyId, c.activeCount]))
        const followedBySet = new Set(followedByRelations.map(r => r.followerId))

        return users.map(({candidateId, companyId, ...u}) => ({
            ...u,
            activeVacanciesCount: u.role === "company" ? (countMap.get(companyId!) ?? 0) : null,
            followStatus: {
                isFollowedBy: followedBySet.has(u.id),
                isFollowing: false
            }
        }))
    }

}