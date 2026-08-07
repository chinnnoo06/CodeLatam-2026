import { Router } from "express";
import { limiter } from "../../config/limite";
import { body, param, query } from "express-validator";
import { handleInputErrors, validateProfilePhotoFormat } from "../../middlewares/reqValidation";
import { converToWebP } from "../../middlewares/convertToWebp";
import { auth } from "../../middlewares/auth";
import { updateProfilePhotoUploads } from "../../middlewares/uploads";
import { UserController } from "../../controllers/user/User.controller";
import { SearchHistoryController } from "../../controllers/social/SearchHistory.controller";
import { validateHasAccessToSeachHistoryItem, validateSearchHistoryItemExists, validateTargetResultUserExists } from "../../middlewares/social/searchHistory";

const router = Router()

router.use(limiter)

router.get("/active-profile",
    auth([]),
    UserController.getActiveProfile
)

router.get("/profile/:publicId",
    auth(['candidate', 'company']),
    param('publicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    UserController.getProfile
)

router.patch("/update-password",
    auth(['candidate', 'company']),
    body('actualPassword').notEmpty().withMessage('La contraseña actual es obligatoria'),
    body('newPassword').notEmpty().withMessage('La contraseña nueva es obligatoria').isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres'),
    body('confirmNewPassword')
        .isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres')
        .custom((value, { req }) => {
            if (value !== req.body.newPassword) {
                throw new Error('Las contraseñas no coinciden');
            }
            return true;
        }),
    handleInputErrors,
    UserController.updatePassword
)

router.patch("/update-email",
    auth(['candidate', 'company']),
    body('email').notEmpty().withMessage('El email es obligatorio').isEmail().toLowerCase().withMessage('Email invalido').isLength({ max: 100 }).withMessage('Máximos 100 caracteres'),
    UserController.updateEmail
)

router.patch("/update-username",
    auth(['candidate', 'company']),
    body('userName').notEmpty().withMessage('El nombre de usuario es obligatorio').isLength({ max: 25 }).withMessage('Máximo 25 caracteres')
        .matches(/^[a-zA-Z0-9_.]+$/).withMessage('Solo se permiten letras (sin acentos), números, guion bajo y punto'),
    UserController.updateUserName
)

router.post("/confirm-update-email",
    auth(['candidate', 'company']),
    body('token').notEmpty().withMessage('El token es obligatorio'),
    UserController.confirmUpdateEmail
)

router.patch('/profile-photo',
    auth([]),
    updateProfilePhotoUploads.fields([
        { name: "profilePhoto", maxCount: 1 }
    ]),
    validateProfilePhotoFormat,
    converToWebP,
    UserController.updateProfilePhoto
)

router.delete('/profile-photo',
    auth([]),
    UserController.deleteProfilePhoto
)

router.get("/search",
    auth(['candidate', 'company']),
    query('search').notEmpty().withMessage('El término de búsqueda es obligatorio').isString().trim(),
    query('page').optional().isInt({ min: 1 }).withMessage('Número de página no válido').toInt(),
    handleInputErrors,
    UserController.searchUsers
)

router.get("/search-history",
    auth(['candidate', 'company']),
    handleInputErrors,
    SearchHistoryController.getSearchHistory
)

router.post("/search-history/:targetResultUserPublicId",
    auth(['candidate', 'company']),
    param('targetResultUserPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateTargetResultUserExists,
    SearchHistoryController.addToSearchHistory
)

router.delete("/search-history/:itemId",
    auth(['candidate', 'company']),
    param('itemId').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validateSearchHistoryItemExists,
    validateHasAccessToSeachHistoryItem,
    SearchHistoryController.removeFromSearchHistory
)

export default router