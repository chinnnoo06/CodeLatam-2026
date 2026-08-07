import { Router } from "express";
import { auth } from "../middlewares/auth";
import { handleInputErrors } from "../middlewares/reqValidation";
import { body, param, query } from "express-validator";
import { requireRoleEntity } from "../middlewares/requireRoleEntity";
import { validateFavoriteVacancyExists, validateHasAccessToVacancy, validateIfVacancyIsActive, validateSearchVacanciesInput, validateVacancyExists, validateVacancyInput } from "../middlewares/vacancy/vacancy";
import { VacancyController } from "../controllers/vacancy/Vacancy.controller";
import { validateCatalogSearchVacancy, validateCatalogVacancy } from "../middlewares/validateCatalog";
import { VacancyApplicationController } from "../controllers/vacancy/VacancyApplication.controller";
import { attachApplicationIfExists, validateApplicationBelongsToVacancy, validateApplicationExists } from "../middlewares/vacancy/vacancyApplication";
import { validateApplicationChatBelongsToApplication, validateApplicationChatExists, validateApplicationChatIsActive, validateApplicationMessageBelongsToApplicationChat, validateApplicationMessageExists, validateHasAccessToApplicationChat, validateHasAccessToApplicationMessage } from "../middlewares/vacancy/applicationChat";
import { ApplicationChatController } from "../controllers/vacancy/ApplicationChat.controller";

const router = Router()

// CREAR VACANTE

router.post("/",
    auth(['company']),
    requireRoleEntity(['company']),
    validateVacancyInput,
    handleInputErrors,
    validateCatalogVacancy,
    VacancyController.createVacancy
)

// LISTADOS (SIEMPRE ARRIBA)

// recomendaciones basadas en el perfil del candidato
router.get("/recommendations",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    query('page').optional().isInt({ min: 1 }).withMessage('Número de página no válido'),
    handleInputErrors,
    VacancyController.getRecommendedVacancies
)

router.get("/search",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    query('page').optional().isInt({ min: 1 }).withMessage('Número de página no válido'),
    validateSearchVacanciesInput,
    handleInputErrors,
    validateCatalogSearchVacancy,
    VacancyController.searchVacancies
)

// favoritos
router.get("/favorites",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    VacancyController.getFavoriteVacancies
)

// mis postulaciones
router.get("/applied",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    query('status').optional().isIn(['applied', 'reviewing', 'accepted', 'rejected']).withMessage('estatús inválido'),
    handleInputErrors,
    VacancyController.getAppliedVacancies
)

// vacantes por perfil de empresa
router.get("/by-company/:companyPublicId",
    auth(['candidate', 'company']),
    param('companyPublicId').isUUID().withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    query('status').optional().isIn(['active', 'inactive']).withMessage('estatús inválido'),
    handleInputErrors,
    VacancyController.getCompanyProfileVacancies
)

// ACCIONES SOBRE VACANTE

// Favoritas
router.post("/:vacancyPublicId/favorites",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateVacancyExists,
    validateFavoriteVacancyExists,
    VacancyController.addToFavoriteVacancies
)

router.delete("/:vacancyPublicId/favorites",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateVacancyExists,
    validateFavoriteVacancyExists,
    VacancyController.removeFromFavoriteVacancies
)

// Postulaciones

router.get("/:vacancyPublicId/applications",
    auth(['company']),
    requireRoleEntity(['company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    query('status').optional().isIn(['applied', 'reviewing', 'accepted', 'rejected']).withMessage('estatús inválido'),
    handleInputErrors,
    validateVacancyExists,
    VacancyApplicationController.getApplications
)


router.post("/:vacancyPublicId/applications",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateVacancyExists,
    validateIfVacancyIsActive,
    attachApplicationIfExists,
    VacancyApplicationController.createApplication
)

router.patch("/:vacancyPublicId/applications/:vacancyApplicationId/status",
    auth(['company']),
    requireRoleEntity(['company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    param('vacancyApplicationId').isInt({ min: 1 }).withMessage('ID no válido'),
    body('status').notEmpty().withMessage('El estatús es obligatorio').isIn(['applied', 'reviewing', 'accepted', 'rejected']).withMessage('estatús inválido'),
    handleInputErrors,
    validateVacancyExists,
    validateHasAccessToVacancy,
    validateApplicationExists,
    validateApplicationBelongsToVacancy,
    VacancyApplicationController.updateApplicationStatus
)

// Chat de postulación:

router.get("/:vacancyPublicId/applications/:vacancyApplicationId/chat-preview",
    auth(['candidate']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    param('vacancyApplicationId').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validateVacancyExists,
    validateApplicationExists,
    validateApplicationBelongsToVacancy,
    ApplicationChatController.getChatPreview
)

router.post("/:vacancyPublicId/applications/chat-previews",
    auth(['company']),
    requireRoleEntity(['company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    body('applicationIds').isArray({ min: 1 }).withMessage('applicationIds debe ser un arreglo'),
    body('applicationIds.*').isInt({ min: 1 }).withMessage('Cada applicationId debe ser un entero'),
    handleInputErrors,
    validateVacancyExists,
    validateHasAccessToVacancy,
    ApplicationChatController.getChatPreviews
)

router.patch("/:vacancyPublicId/applications/:vacancyApplicationId/chat/:applicationChatId/status",
    auth(['company']),
    requireRoleEntity(['company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    param('vacancyApplicationId').isInt({ min: 1 }).withMessage('ID no válido'),
    param('applicationChatId').isInt({ min: 1 }).withMessage('ID no válido'),
    body('status').notEmpty().withMessage('El estatús es obligatorio').isIn(['active', 'inactive']).withMessage('estatús inválido'),
    handleInputErrors,
    validateVacancyExists,
    validateApplicationExists,
    validateApplicationBelongsToVacancy,
    validateApplicationChatExists,
    validateApplicationChatBelongsToApplication,
    validateHasAccessToApplicationChat,
    ApplicationChatController.handleChatStatus
)

router.get("/:vacancyPublicId/applications/:vacancyApplicationId/chat/:applicationChatId/messages",
    auth(['candidate', 'company']),
    requireRoleEntity(['candidate', 'company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    param('vacancyApplicationId').isInt({ min: 1 }).withMessage('ID no válido'),
    param('applicationChatId').isInt({ min: 1 }).withMessage('ID no válido'),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    validateVacancyExists,
    validateApplicationExists,
    validateApplicationBelongsToVacancy,
    validateApplicationChatExists,
    validateApplicationChatBelongsToApplication,
    validateHasAccessToApplicationChat,
    ApplicationChatController.getChatMessages
)

router.post("/:vacancyPublicId/applications/:vacancyApplicationId/chat/:applicationChatId/messages",
    auth(['candidate', 'company']),
    requireRoleEntity(['candidate', 'company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    param('vacancyApplicationId').isInt({ min: 1 }).withMessage('ID no válido'),
    param('applicationChatId').isInt({ min: 1 }).withMessage('ID no válido'),
    body('content').notEmpty().withMessage('El contenido es obligatorio'),
    handleInputErrors,
    validateVacancyExists,
    validateApplicationExists,
    validateApplicationBelongsToVacancy,
    validateApplicationChatExists,
    validateApplicationChatBelongsToApplication,
    validateHasAccessToApplicationChat,
    validateApplicationChatIsActive,
    ApplicationChatController.sendMessage
)

router.delete("/:vacancyPublicId/applications/:vacancyApplicationId/chat/:applicationChatId/messages/:messageId",
    auth(['candidate', 'company']),
    requireRoleEntity(['candidate', 'company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    param('vacancyApplicationId').isInt({ min: 1 }).withMessage('ID no válido'),
    param('applicationChatId').isInt({ min: 1 }).withMessage('ID no válido'),
    param('messageId').isInt({ min: 1 }).withMessage('ID no válido'),
    handleInputErrors,
    validateVacancyExists,
    validateApplicationExists,
    validateApplicationBelongsToVacancy,
    validateApplicationChatExists,
    validateApplicationChatBelongsToApplication,
    validateHasAccessToApplicationChat,
    validateApplicationMessageExists,
    validateApplicationMessageBelongsToApplicationChat,
    validateHasAccessToApplicationMessage,
    validateApplicationChatIsActive,
    ApplicationChatController.deleteMessage
)


// Status
router.patch("/:vacancyPublicId/status",
    auth(['company']),
    requireRoleEntity(['company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    body('isPaused').isIn(['true', 'false', true, false]).withMessage('isPaused debe ser un valor booleano').toBoolean(),
    handleInputErrors,
    validateVacancyExists,
    validateHasAccessToVacancy,
    VacancyController.updateVacancyStatus
)

// LimitDate
router.patch("/:vacancyPublicId/limit-date",
    auth(['company']),
    requireRoleEntity(['company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    body('limitDate')
        .isISO8601({ strict: true }).withMessage('La fecha debe tener formato YYYY-MM-DD válido')
        .custom((value) => {
            const [year, month, day] = value.split('-').map(Number)

            const input = new Date(year, month - 1, day) // LOCAL, no UTC

            // validar que la fecha exista
            if (isNaN(input.getTime())) {
                throw new Error('La fecha no es válida')
            }

            const today = new Date()
            today.setHours(0, 0, 0, 0)

            if (input < today) {
                throw new Error('La fecha no puede ser menor a la actual')
            }

            return true
        }),
    handleInputErrors,
    validateVacancyExists,
    validateHasAccessToVacancy,
    VacancyController.updateVacancyLimitDate
)


// CRUD

router.get("/:vacancyPublicId",
    auth(['candidate', 'company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateVacancyExists,
    VacancyController.getVacancy
)

router.delete("/:vacancyPublicId",
    auth(['company']),
    requireRoleEntity(['company']),
    param('vacancyPublicId').isUUID().withMessage('ID no válido'),
    handleInputErrors,
    validateVacancyExists,
    validateHasAccessToVacancy,
    VacancyController.deleteVacancy
)

export default router