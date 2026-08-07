import { Router } from "express";
import { auth } from "../middlewares/auth";
import { PublicationController } from "../controllers/publication/Publication.controller";
import { publicationUploads } from "../middlewares/uploads";
import { converToWebP } from "../middlewares/convertToWebp";
import { handleInputErrors, validatePublicationPhotosFormat } from "../middlewares/reqValidation";
import { validateCommentsEnabled, validateFavoritePublicationExists, validateHasAccessToPublication, validateLikesEnabled, validatePublicationExists, validatePublicationInput } from "../middlewares/publication/publication";
import { body, param, query } from "express-validator";
import { ReactionController } from "../controllers/publication/Reaction.controller";
import { validateCommentReactionExists, validatePublicationReactionExists } from "../middlewares/publication/reaction";
import { CommentController } from "../controllers/publication/Comment.controller";
import { validateCommentExists, validateHasAccessToComment, validateParentCommentExists } from "../middlewares/publication/comment";
import { CompositeCursorQueryParams } from "../types/common/common.dto";
import { FeedCursorQueryParams } from "../types/publication/publication.dto";

const router = Router()

// CREAR PUBLICACIÓN

router.post("/",
    auth(['candidate', 'company']),
    publicationUploads.fields([
        { name: "publicationPhotos", maxCount: 5 }
    ]),
    validatePublicationPhotosFormat,
    validatePublicationInput,
    handleInputErrors,
    converToWebP,
    PublicationController.createPublication
)

// LISTADOS (SIEMPRE ARRIBA)

// feed de publicaciones
router.get("/feed",
    auth(['candidate', 'company']),

    // cursor del tramo "seguidos"
    query('followingCursorId').optional().isInt({ min: 1 }).withMessage('Número de followingCursorId no válido'),
    query('followingCursorBucket').optional().isInt({ min: 0 }).withMessage('Número de followingCursorBucket no válido'),

    // cursor del tramo "no seguidos"
    query('notFollowingCursorId').optional().isInt({ min: 1 }).withMessage('Número de notFollowingCursorId no válido'),
    query('notFollowingCursorBucket').optional().isInt({ min: 0 }).withMessage('Número de notFollowingCursorBucket no válido'),

    query().custom((_, { req }) => {
        const q = req.query as FeedCursorQueryParams

        const followingPair = [q.followingCursorId, q.followingCursorBucket]
        const followingBothPresent = followingPair.every(v => v !== undefined)
        const followingBothMissing = followingPair.every(v => v === undefined)

        if (!followingBothPresent && !followingBothMissing) {
            throw new Error('followingCursorId y followingCursorBucket deben enviarse juntos')
        }

        const notFollowingPair = [q.notFollowingCursorId, q.notFollowingCursorBucket]
        const notFollowingBothPresent = notFollowingPair.every(v => v !== undefined)
        const notFollowingBothMissing = notFollowingPair.every(v => v === undefined)

        if (!notFollowingBothPresent && !notFollowingBothMissing) {
            throw new Error('notFollowingCursorId y notFollowingCursorBucket deben enviarse juntos')
        }

        return true
    }),
    handleInputErrors,
    PublicationController.getFeedPublications
)

// favoritos
router.get("/favorites",
    auth(['candidate', 'company']),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    PublicationController.getFavoritePublications
)

// publicaciones de perfil
router.get("/by-user/:publicId",
    auth(['candidate', 'company']),
    param('publicId').isUUID().withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    PublicationController.getProfilePublications
)

// ACCIONES SOBRE PUBLICACIÓN (SUB-RECURSOS)

// favoritos
router.post("/:publicationPublicId/favorites",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateFavoritePublicationExists,
    PublicationController.addToFavoritePublications
)

router.delete("/:publicationPublicId/favorites",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateFavoritePublicationExists,
    PublicationController.removeFromFavoritePublications
)

// REACCIONES PUBLICACIÓN

router.get("/:publicationPublicId/reactions",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateLikesEnabled,
    ReactionController.getReactionsFromPublication
)

router.post("/:publicationPublicId/reactions",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validatePublicationReactionExists,
    ReactionController.addReactionToPublication
)

router.delete("/:publicationPublicId/reactions",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validatePublicationReactionExists,
    ReactionController.removeReactionFromPublication
)

// COMENTARIOS

router.post("/:publicationPublicId/comments",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    body('content').trim().notEmpty().withMessage('El contenido es obligatorip').isLength({ max: 500 }).withMessage('Máximo 500 caracteres'),
    body('parentId').optional().isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateCommentsEnabled,
    validateParentCommentExists,
    CommentController.createComment
)

router.get("/:publicationPublicId/comments",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    query('cursorId').optional().isInt({ min: 1 }).withMessage('Número de cursorId no válido'),
    query('cursorScore').optional().isInt({ min: 0 }).withMessage('Número de cursorScore no válido'),
    query().custom((_, { req }) => {
        const query = req.query as CompositeCursorQueryParams

        const hasCursorId = query.cursorId !== undefined
        const hasCursorScore = query.cursorScore !== undefined

        const bothPresent = hasCursorId && hasCursorScore
        const bothMissing = !hasCursorId && !hasCursorScore

        if (!bothPresent && !bothMissing) {
            throw new Error(
                'cursorId y cursorScore deben enviarse juntos'
            )
        }

        return true
    }),
    handleInputErrors,
    validatePublicationExists,
    validateCommentsEnabled,
    CommentController.getParrentsComments
)

router.get("/:publicationPublicId/comments/:commentId",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    param('commentId').isInt({ min: 1 }).withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateCommentsEnabled,
    validateCommentExists(),
    CommentController.getRepliesComments
)

router.delete("/:publicationPublicId/comments/:commentId",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    param('commentId').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateCommentsEnabled,
    validateCommentExists({ optional: true }),
    validateHasAccessToComment,
    CommentController.removeComment
)

// REACCIONES COMENTARIOS

router.post("/:publicationPublicId/comments/:commentId/reactions",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    param('commentId').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateCommentsEnabled,
    validateCommentExists(),
    validateCommentReactionExists,
    ReactionController.addReactionToComment
)

router.delete("/:publicationPublicId/comments/:commentId/reactions",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    param('commentId').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateCommentsEnabled,
    validateCommentExists(),
    validateCommentReactionExists,
    ReactionController.removeReactionFromComment
)

// CRUD INDIVIDUAL (SIEMPRE AL FINAL)

router.get("/:publicationPublicId",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    PublicationController.getPublication
)

router.patch("/:publicationPublicId",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    validatePublicationInput,
    handleInputErrors,
    validatePublicationExists,
    validateHasAccessToPublication,
    PublicationController.updatePublication
)

router.delete("/:publicationPublicId",
    auth(['candidate', 'company']),
    param('publicationPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validatePublicationExists,
    validateHasAccessToPublication,
    PublicationController.deletePublication
)

export default router