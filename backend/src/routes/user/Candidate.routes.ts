import { Router } from "express";
import { body, param } from "express-validator";
import { handleInputErrors, validateCandidateCvFormat, validateProfilePhotoFormat } from "../../middlewares/reqValidation";
import { validateCatalogCandidate } from "../../middlewares/validateCatalog";
import { auth } from "../../middlewares/auth";
import { requireRoleEntity } from "../../middlewares/requireRoleEntity";
import { profileUploads } from "../../middlewares/uploads";
import { CandidateController } from "../../controllers/user/Candidate.controller";
import { validateHasAccessToWorkExperience, validateWorkExperienceExists, validateWorkExperienceInput } from "../../middlewares/candidate/workExperience";
import { validateExperienceProjectBelongsToWorkExperience, validateExperienceProjectExists, validateExperienceProjectInput } from "../../middlewares/candidate/experienceProject";

const router = Router()

router.patch("/",
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    body('name').notEmpty().withMessage('El nombre es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('surname').notEmpty().withMessage('El Apellido es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('aboutMe').trim().notEmpty().withMessage('La bibliográfia es obligatoria').isLength({ max: 500 }).withMessage('Máximo 500 caracteres'),
    body('dateOfBirth')
        .isISO8601({ strict: true }).withMessage('La fecha debe tener formato YYYY-MM-DD válido')
        .custom((value) => {
            const [year, month, day] = value.split('-').map(Number)

            const birthDate = new Date(year, month - 1, day)

            // validar que la fecha exista realmente
            if (isNaN(birthDate.getTime())) {
                throw new Error('La fecha no es válida')
            }

            const today = new Date()
            let age = today.getFullYear() - birthDate.getFullYear()

            const monthDiff = today.getMonth() - birthDate.getMonth()

            if (
                monthDiff < 0 ||
                (monthDiff === 0 && today.getDate() < birthDate.getDate())
            ) {
                age--
            }

            if (age < 18) {
                throw new Error('Debes ser mayor de 18 años')
            }

            return true
        }),
    body('address').notEmpty().withMessage('La dirección es obligatoria').isLength({ max: 150 }).withMessage('Máximo 150 caracteres'),
    body('githubUrl').optional().isURL().withMessage('La URL de github debe ser una URL válida').isLength({ max: 255 }).withMessage('Máximo 255 caracteres').matches(/^https:\/\/github\.com\/.+/).withMessage('Debe ser una URL de GitHub (https://github.com/...)'),
    body('portfolioUrl').optional().isURL().withMessage('La URL del portafolio debe ser una URL válida').isLength({ max: 255 }).withMessage('Máximo 255 caracteres'),
    body('sexId').isInt().withMessage('Debe ser un número válido').withMessage('El sexo es obligatorio'),
    body('stateId').isInt().withMessage('Debe ser un número válido').withMessage('El estado es obligatorio'),
    body('workingMethodId').isInt().withMessage('Debe ser un número válido').withMessage('El metodo de trabajo es obligatorio'),
    body('workdayTypeId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El tipo de jornada laboral es obligatorio'),
    body('universityId').isInt().withMessage('Debe ser un número válido').withMessage('La universidad es obligatoria'),
    body('timeToCompleteStudies')
        .if((value, { req }) => Number(req.body.universityId) !== 55)
        .isIn([
            '6 MESES',
            '1 AÑO',
            '2 AÑOS',
            'MAS DE 2 AÑOS',
            'GRADUADO'
        ])
        .withMessage('Valor inválido para tiempo restante para finalizar estudios'),

    handleInputErrors,
    validateCatalogCandidate,
    CandidateController.updateProfile
)

router.patch('/cv',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    profileUploads("candidate").fields([
        { name: "cv", maxCount: 1 }
    ]),
    validateCandidateCvFormat,
    CandidateController.updateCV
)

router.delete('/cv',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    CandidateController.deleteCV
)

router.put('/technologies-skills',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    body('technologiesSkills').notEmpty().withMessage('technologiesSkills es obligatorio').isArray().withMessage('technologiesSkills debe ser un arreglo'),
    body('technologiesSkills.*').isInt().withMessage('Cada tecnología debe ser un número entero'),
    handleInputErrors,
    validateCatalogCandidate,
    CandidateController.updateTechnologiesSkills
)

router.post('/work-experiences',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    validateWorkExperienceInput,
    handleInputErrors,
    CandidateController.addWorkExperience
)

router.patch('/work-experiences/:experienceId',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    param('experienceId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido'),
    validateWorkExperienceInput,
    handleInputErrors,
    validateWorkExperienceExists,
    validateHasAccessToWorkExperience,
    CandidateController.updateWorkExperience
)

router.delete('/work-experiences/:experienceId',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    param('experienceId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido'),
    handleInputErrors,
    validateWorkExperienceExists,
    validateHasAccessToWorkExperience,
    CandidateController.deleteWorkExperience
)

router.post('/work-experiences/:experienceId/experience-projects',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    param('experienceId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido'),
    validateExperienceProjectInput,
    handleInputErrors,
    validateWorkExperienceExists,
    validateHasAccessToWorkExperience,
    CandidateController.addExperienceProjectToWorkExperience
)

router.patch('/work-experiences/:experienceId/experience-projects/:projectId',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    param('experienceId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido'),
    param('projectId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido'),
    validateExperienceProjectInput,
    handleInputErrors,
    validateWorkExperienceExists,
    validateHasAccessToWorkExperience,
    validateExperienceProjectExists,
    validateExperienceProjectBelongsToWorkExperience,
    CandidateController.updateExperienceProjectFromWorkExperience
)

router.delete('/work-experiences/:experienceId/experience-projects/:projectId',
    auth(["candidate"]),
    requireRoleEntity(["candidate"]),
    param('experienceId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido'),
    param('projectId').isInt().withMessage('ID no valido').custom(value => value > 0).withMessage('ID no valido'),
    handleInputErrors,
    validateWorkExperienceExists,
    validateHasAccessToWorkExperience,
    validateExperienceProjectExists,
    validateExperienceProjectBelongsToWorkExperience,
    CandidateController.deleteExperienceProjectFromWorkExperience
)

export default router