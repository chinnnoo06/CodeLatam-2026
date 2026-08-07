import type { NextFunction, Request, Response } from "express"

import { HttpError } from "../../utils/error"

import Follow from "../../models/social/Follow"

import { userRepository } from "../../repositories/user/User.repository"
import { followRepository } from "../../repositories/social/Follow.repository"

import { UserPayload } from "../../types/user/user.type";
import { FollowListType } from "../../types/social/follow.type"
import { RequestWithUserAndTargetFollowUser } from "../../types/express/social/follow";

declare global {
    namespace Express {
        interface Request {
            targetFollowUser?: UserPayload
            follow?: Follow
        }
    }
}

export const validateTargetFollowUserExists = async (req: Request<{ publicId: string }>, res: Response, next: NextFunction) => {
    const { publicId } = req.params
    try {
        const targetFollowUser = await userRepository.findByPublicId(publicId)

        if (!targetFollowUser) {
            throw new HttpError(404, "El usuario de la acción no existe")
        }

        req.targetFollowUser = targetFollowUser

        next()
    } catch (error) {
        next(error)
    }
}

export const attachFollow = (type: FollowListType) => {
    return async (req: RequestWithUserAndTargetFollowUser, res: Response, next: NextFunction) => {
        try {
            const userAuthId = req.user.id
            const targetFollowUserId = req.targetFollowUser.id

            const followerId = type === "following" ? userAuthId : targetFollowUserId
            const followedId = type === "following" ? targetFollowUserId : userAuthId

            const followExist = await followRepository.findFollow(followerId, followedId)

            if (followExist) {
                req.follow = followExist
            }

            next()
        } catch (error) {
            next(error)
        }
    }
}
export const validateNotSelfAction = (req: RequestWithUserAndTargetFollowUser, res: Response, next: NextFunction) => {

    if (req.user.id === req.targetFollowUser.id) {
        throw new HttpError(400, "No puedes realizar esta acción a ti mismo")
    }

    next()
}