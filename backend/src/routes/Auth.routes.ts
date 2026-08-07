import { Router } from "express";
import { limiter } from "../config/limite";
import { body } from "express-validator";
import { handleInputErrors, validateCandidateCvFormat, validateCompanyTaxFormat, validateProfilePhotoFormat } from "../middlewares/reqValidation";
import { validateCatalogCandidate, validateCatalogCompany } from "../middlewares/validateCatalog";
import { converToWebP } from "../middlewares/convertToWebp";
import { parseArrayField } from "../middlewares/convertToArray";
import { profileUploads } from "../middlewares/uploads";
import { AuthController } from "../controllers/Auth.controller";

const router = Router()

router.use(limiter)

router.post('/create-account/admin',
    profileUploads("admin").fields([
        { name: "profilePhoto", maxCount: 1 }
    ]),
    validateProfilePhotoFormat,
    body('name').notEmpty().withMessage('El nombre es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('surname').notEmpty().withMessage('El Apellido es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('userName').notEmpty().withMessage('El nombre de usuario es obligatorio').isLength({ max: 25 }).withMessage('Máximo 25 caracteres')
        .matches(/^[a-zA-Z0-9_.]+$/).withMessage('Solo se permiten letras (sin acentos), números, guion bajo y punto'),
    body('password').notEmpty().withMessage('La contraseña es obligatoria').isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres'),
    body('confirmPassword')
        .notEmpty().withMessage('La confirmación de contraseña es obligatoria')
        .isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Las contraseñas no coinciden');
            }
            return true;
        }),
    body('email').notEmpty().withMessage('El email es obligatorio').isEmail().toLowerCase().withMessage('Email invalido').isLength({ max: 100 }).withMessage('Máximos 100 caracteres'),
    body('employerNumber').notEmpty().withMessage('El Número de empleado es obligatorio').isLength({ min: 6, max: 6 }).withMessage('El Número de empleado debe tener 6 dígitos').matches(/^\d{6}$/).withMessage('El Número de empleado solo debe contener números'),
    handleInputErrors,
    converToWebP,
    AuthController.createAdminAccount
)

router.post('/create-account/candidate',
    profileUploads("candidate").fields([
        { name: "profilePhoto", maxCount: 1 },
        { name: "cv", maxCount: 1 }
    ]),
    validateProfilePhotoFormat,
    validateCandidateCvFormat,
    parseArrayField('technologiesSkills'),
    body('name').notEmpty().withMessage('El nombre es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('surname').notEmpty().withMessage('El Apellido es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('userName').notEmpty().withMessage('El nombre de usuario es obligatorio').isLength({ max: 25 }).withMessage('Máximo 25 caracteres')
        .matches(/^[a-zA-Z0-9_.]+$/).withMessage('Solo se permiten letras (sin acentos), números, guion bajo y punto'),
    body('aboutMe').trim().notEmpty().withMessage('La bibliográfia es obligatoria').isLength({ max: 500 }).withMessage('Máximo 500 caracteres'),
    body('password').notEmpty().withMessage('La contraseña es obligatoria').isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres'),
    body('confirmPassword')
        .notEmpty().withMessage('La confirmación de contraseña es obligatoria')
        .isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Las contraseñas no coinciden');
            }
            return true;
        }),
    body('email').notEmpty().withMessage('El email es obligatorio').isEmail().toLowerCase().withMessage('Email invalido').isLength({ max: 100 }).withMessage('Máximos 100 caracteres'),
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
    body('sexId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El sexo es obligatorio'),
    body('stateId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El estado es obligatorio'),
    body('workingMethodId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El metodo de trabajo es obligatorio'),
    body('workdayTypeId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El tipo de jornada laboral es obligatorio'),
    body('universityId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('La universidad es obligatoria'),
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
    converToWebP,
    AuthController.createCandidateAccount
)

router.post('/create-account/company',
    profileUploads("company").fields([
        { name: "profilePhoto", maxCount: 1 },
        { name: "proofOfTaxStatus", maxCount: 1 }
    ]),
    validateProfilePhotoFormat,
    validateCompanyTaxFormat,
    body('name').notEmpty().withMessage('El nombre es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('userName').notEmpty().withMessage('El nombre de usuario es obligatorio').isLength({ max: 25 }).withMessage('Máximo 25 caracteres')
        .matches(/^[a-zA-Z0-9_.]+$/).withMessage('Solo se permiten letras (sin acentos), números, guion bajo y punto'),
    body('description').trim().notEmpty().withMessage('La descripción es obligatoria').isLength({ max: 500 }).withMessage('Máximo 500 caracteres'),
    body('password').notEmpty().withMessage('La contraseña es obligatoria').isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres'),
    body('confirmPassword')
        .notEmpty().withMessage('La confirmación de contraseña es obligatoria')
        .isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Las contraseñas no coinciden');
            }
            return true;
        }),
    body('email').notEmpty().withMessage('El email es obligatorio').isEmail().toLowerCase().withMessage('Email invalido').isLength({ max: 100 }).withMessage('Máximos 100 caracteres'),
    body('creationDate')
        .isISO8601({ strict: true }).withMessage('La fecha debe tener formato YYYY-MM-DD válido')
        .custom((value) => {
            const [year, month, day] = value.split('-').map(Number)

            const input = new Date(year, month - 1, day)

            // validar que la fecha exista
            if (isNaN(input.getTime())) {
                throw new Error('La fecha no es válida')
            }

            const today = new Date()
            today.setHours(0, 0, 0, 0)

            if (input > today) {
                throw new Error('La fecha no puede ser mayor a la actual')
            }

            return true
        }),
    body('webSiteUrl').optional().isURL().withMessage('La URL del sitio debe ser una URL válida').isLength({ max: 255 }).withMessage('Máximo 255 caracteres'),
    body('sectorId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El sector es obligatorio'),
    body('companySizeId').isInt().withMessage('Debe ser un número válido').toInt().withMessage('El tamaño de empresa es obligatorio'),
    body('rfc')
        .notEmpty().withMessage('El RFC es obligatorio')
        .trim()
        .toUpperCase()
        .matches(/^[A-ZÑ&]{3,4}[0-9]{6}[A-Z0-9]{3}$/)
        .withMessage('El RFC ingresado no es válido. Debe tener el formato: EXT990101NI1'),
    handleInputErrors,
    validateCatalogCompany,
    converToWebP,
    AuthController.createCompanyAccount
)

router.post('/confirm-account',
    body('token').notEmpty().withMessage('El token es obligatorio'),
    handleInputErrors,
    AuthController.confirmAccount
)

router.post('/forward-verification-email',
    body('email').notEmpty().withMessage('El email es obligatorio').isEmail().toLowerCase().withMessage('Email invalido').isLength({ max: 100 }).withMessage('Máximos 100 caracteres'),
    handleInputErrors,
    AuthController.forwardVerificationEmail
)

router.post("/login",
    body('email').notEmpty().withMessage('El email es obligatorio').isEmail().toLowerCase().withMessage('Email invalido'),
    body('password').notEmpty().withMessage('La contraseña es obligatoria'),
    handleInputErrors,
    AuthController.login
)

router.post('/send-reset-password-email',
    body('email').notEmpty().withMessage('El email es obligatorio').isEmail().toLowerCase().withMessage('Email invalido').isLength({ max: 100 }).withMessage('Máximos 100 caracteres'),
    handleInputErrors,
    AuthController.sendRecoverPasswordEmail
)

router.post('/verify-reset-password-token',
    body('token').notEmpty().withMessage('El token es obligatorio'),
    handleInputErrors,
    AuthController.verifyRecoverPasswordToken
)

router.post("/save-new-password",
    body('token').notEmpty().withMessage('El token es obligatorio'),
    body('newPassword').notEmpty().withMessage('La nueva contraseña es obligatoria').isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres'),
    body('confirmNewPassword')
        .notEmpty().withMessage('La confirmación de contraseña es obligatoria')
        .isLength({ min: 8, max: 100 }).withMessage('Entre 8 y 100 caracteres')
        .custom((value, { req }) => {
            if (value !== req.body.newPassword) {
                throw new Error('Las contraseñas no coinciden');
            }
            return true;
        }),
    handleInputErrors,
    AuthController.saveNewPassword
)


export default router