import type { NextFunction, Request, Response } from "express"

import { FollowService } from "../../services/social/Follow.service";

import { RequestWithUserAndTargetFollowUser } from "../../types/express/social/follow";
import { CursorPaginationQWithSearchQueryParams } from "../../types/common/common.dto";

export class FollowController {

  static followUser = async (req: RequestWithUserAndTargetFollowUser, res: Response, next: NextFunction) => {
    const userAuthId = req.user.id
    const targetFollowUserId = req.targetFollowUser.id

    try {
      if (!req.follow) {
        await FollowService.followUser(userAuthId, targetFollowUserId)
        return res.status(201).json({ message: "Follow realizado correctamente" });
      }

      return res.status(200).json({ message: "Ya seguías a esa persona" });
    } catch (error) {
      next(error)
    }
  }

  static unfollowUser = async (req: RequestWithUserAndTargetFollowUser, res: Response, next: NextFunction) => {
    const userAuthId = req.user.id
    const targetFollowUserId = req.targetFollowUser.id
    const follow = req.follow

    try {
      if (follow) {
        await FollowService.unfollowUser(follow, userAuthId, targetFollowUserId)
        return res.status(200).json({ message: "Unfollow realizado correctamente" });
      }

      return res.status(200).json({ message: "El usuario ya no era seguido" });
    } catch (error) {
      next(error)
    }
  }

  static removeFollower = async (req: RequestWithUserAndTargetFollowUser, res: Response, next: NextFunction) => {
    const userAuthId = req.user.id
    const targetFollowUserId = req.targetFollowUser.id
    const follow = req.follow

    try {
      if (follow) {
        await FollowService.removeFollower(follow, userAuthId, targetFollowUserId)
        return res.status(200).json({ message: "Usuario eliminado de seguidores correctamente" });
      }

      return res.status(200).json({ message: "El usuario ya no era tu seguidor" });
    } catch (error) {
      next(error)
    }
  }

  static getFollowersUser = async (req: RequestWithUserAndTargetFollowUser<{ publicId: string }, {}, {}, CursorPaginationQWithSearchQueryParams>, res: Response, next: NextFunction) => {
    const targetFollowUserId = req.targetFollowUser.id
    const currentUserId = req.user.id
    const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
    const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;
    const limit = 20

    try {
      const data = await FollowService.getFollowersUser(currentUserId, targetFollowUserId, cursor, limit, search)

      return res.status(200).json(data);
    } catch (error) {
      next(error)
    }
  }

  static getFollowingUser = async (req: RequestWithUserAndTargetFollowUser<{ publicId: string }, {}, {}, CursorPaginationQWithSearchQueryParams>, res: Response, next: NextFunction) => {
    const targetFollowUserId = req.targetFollowUser.id
    const currentUserId = req.user.id
    const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : null
    const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;
    const limit = 20

    try {
      const data = await FollowService.getFollowingUser(currentUserId, targetFollowUserId, cursor, limit, search)

      return res.status(200).json(data);
    } catch (error) {
      next(error)
    }
  }
}