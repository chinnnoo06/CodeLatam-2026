import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { FollowController } from "../../controllers/social/Follow.controller";
import { param, query } from "express-validator";
import { attachFollow, validateNotSelfAction, validateTargetFollowUserExists } from "../../middlewares/social/follow";
import { handleInputErrors } from "../../middlewares/reqValidation";

const router = Router()

router.post("/:publicId",
    auth(['candidate', 'company']),
    param('publicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateTargetFollowUserExists,
    validateNotSelfAction,
    attachFollow("following"),
    FollowController.followUser
)

router.delete("/:publicId",
    auth(['candidate', 'company']),
    param('publicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateTargetFollowUserExists,
    validateNotSelfAction,
    attachFollow("following"),
    FollowController.unfollowUser
)

router.delete("/followers/:publicId",
    auth(['candidate', 'company']),
    param('publicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateTargetFollowUserExists,
    validateNotSelfAction,
    attachFollow("follower"),
    FollowController.removeFollower
)

router.get("/:publicId/followers",
    auth(['candidate', 'company']),
    param('publicId').isUUID().withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    validateTargetFollowUserExists,
    FollowController.getFollowersUser
)

router.get("/:publicId/following",
    auth(['candidate', 'company']),
    param('publicId').isUUID().withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    validateTargetFollowUserExists,
    FollowController.getFollowingUser
)

export default router