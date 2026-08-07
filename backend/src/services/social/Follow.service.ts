import db from "../../config/db"
import Follow from "../../models/social/Follow"
import { followRepository } from "../../repositories/social/Follow.repository"
import { userRepository } from "../../repositories/user/User.repository"
import { UserPayload } from "../../types/user/user.type";
import { HttpError } from "../../utils/error"
import { NotificationService } from "./notification/Notification.service"

export class FollowService {

    static followUser = async (userAuthId: UserPayload['id'], targetFollowUserId: UserPayload['id']) => {
        const t = await db.transaction()

        try {
            const followerUser = await userRepository.findById(userAuthId)

            if (!followerUser) throw new HttpError(404, 'No existe el usuario seguidor')

            const followedUser = await userRepository.findById(targetFollowUserId)

            if (!followedUser) throw new HttpError(404, 'No existe el usuario a seguir')

            await followRepository.createFollow({ followerId: followerUser.id, followedId: followedUser.id }, t)

            await followerUser.increment({ followingCount: 1 }, { transaction: t })
            await followedUser.increment({ followersCount: 1 }, { transaction: t })

            await NotificationService.notifyNewFollow(followerUser.id, followedUser.id, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static unfollowUser = async (follow: Follow, userAuthId: UserPayload['id'], targetFollowUserId: UserPayload['id']) => {
        const t = await db.transaction()

        try {
            const followerUser = await userRepository.findById(userAuthId)

            if (!followerUser) throw new HttpError(404, 'No existe el usuario seguidor')

            const followedUser = await userRepository.findById(targetFollowUserId)

            if (!followedUser) throw new HttpError(404, 'No existe el usuario a dejar de seguir')

            await follow.destroy({ transaction: t })

            await followerUser.decrement({ followingCount: 1 }, { transaction: t })
            await followedUser.decrement({ followersCount: 1 }, { transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static removeFollower = async (follow: Follow, userAuthId: UserPayload['id'], targetFollowUserId: UserPayload['id']) => {
        const t = await db.transaction()

        try {
            const followerUser = await userRepository.findById(targetFollowUserId)

            if (!followerUser) throw new HttpError(404, 'No existe el usuario seguidor')

            const followedUser = await userRepository.findById(userAuthId)

            if (!followedUser) throw new HttpError(404, 'No existe el usuario a dejar de seguir')

            await follow.destroy({ transaction: t })

            await followerUser.decrement({ followingCount: 1 }, { transaction: t })
            await followedUser.decrement({ followersCount: 1 }, { transaction: t })

            await t.commit()
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    static getFollowersUser = async (currentUserId: UserPayload['id'], followedId: Follow['followedId'], cursor: number | null, limit: number, search?: string) => {
        const normalizedSearch = search?.trim() || "";

        const currentUserFollowRecord = !normalizedSearch && cursor === null
            ? await followRepository.getCurrentUserFollowFromListQuery("follower", followedId, currentUserId)
            : null

        const currentUserFollow = currentUserFollowRecord
            ? {
                ...currentUserFollowRecord,

                follower: {
                    ...currentUserFollowRecord.follower,

                    followStatus: {
                        isFollowing: false,
                        isFollowedBy: false
                    }
                }
            }
            : null

        const followers = await followRepository.getFollowListQuery(
            "follower",
            followedId,
            currentUserId,
            limit + 1,
            cursor,
            normalizedSearch
        );

        const hasMore = followers.length > limit;

        const slicedFollowers = followers.slice(0, limit);

        const nextCursor: number | null = hasMore
            ? slicedFollowers[slicedFollowers.length - 1].id
            : null

        const userIds = slicedFollowers.map(f => f.followerId);

        const [followingRelations, followedByRelations] = await Promise.all([
            followRepository.getFollowRelations(currentUserId, userIds),
            followRepository.getFollowedByRelations(currentUserId, userIds)
        ]);

        const followingSet = new Set(
            followingRelations.map(r => r.followedId)
        )

        const followedBySet = new Set(
            followedByRelations.map(r => r.followerId)
        )

        const mappedFollowers = slicedFollowers.map(f => {
            if (!f.follower) throw new HttpError(500, "No hay usuario asociado")

            const follower = f.follower;

            return {
                ...f,
                follower: {
                    ...follower,
                    followStatus: {
                        isFollowing: followingSet.has(follower.id),
                        isFollowedBy: followedBySet.has(follower.id)
                    }
                }
            };
        });

        return {
            myFollow: currentUserFollow,
            followers: mappedFollowers,
            hasMore,
            nextCursor
        };
    }

    static getFollowingUser = async (currentUserId: UserPayload['id'], followerId: Follow['followedId'], cursor: number | null, limit: number, search?: string) => {
        const normalizedSearch = search?.trim() || "";

        const currentUserFollowRecord = !normalizedSearch && cursor === null
            ? await followRepository.getCurrentUserFollowFromListQuery("following", followerId, currentUserId)
            : null


        const currentUserFollow = currentUserFollowRecord
            ? {
                ...currentUserFollowRecord,

                followed: {
                    ...currentUserFollowRecord.followed,

                    followStatus: {
                        isFollowing: false,
                        isFollowedBy: false
                    }
                }
            }
            : null

        const following = await followRepository.getFollowListQuery(
            "following",
            followerId,
            currentUserId,
            limit + 1,
            cursor,
            normalizedSearch
        );

        const hasMore = following.length > limit;

        const slicedFollowing = following.slice(0, limit);

        const nextCursor: number | null = hasMore
            ? slicedFollowing[slicedFollowing.length - 1].id
            : null

        const userIds = slicedFollowing.map(f => f.followedId);

        const [followingRelations, followedByRelations] = await Promise.all([
            followRepository.getFollowRelations(currentUserId, userIds),
            followRepository.getFollowedByRelations(currentUserId, userIds)
        ]);

        const followingSet = new Set(
            followingRelations.map(r => r.followedId)
        )

        const followedBySet = new Set(
            followedByRelations.map(r => r.followerId)
        )

        const mappedFollowing = slicedFollowing.map(f => {
            if (!f.followed) throw new HttpError(500, "No hay usuario asociado")

            const followed = f.followed;

            return {
                ...f,
                followed: {
                    ...followed,
                    followStatus: {
                        isFollowing: followingSet.has(followed.id),
                        isFollowedBy: followedBySet.has(followed.id)
                    }
                }
            };
        });

        return {
            myFollow: currentUserFollow,
            following: mappedFollowing,
            hasMore,
            nextCursor

        };
    }

}