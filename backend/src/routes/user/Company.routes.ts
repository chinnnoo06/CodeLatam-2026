import { Router } from "express";
import { body } from "express-validator";
import { handleInputErrors, validateCompanyTaxFormat } from "../../middlewares/reqValidation";
import { validateCatalogCompany } from "../../middlewares/validateCatalog";
import { auth } from "../../middlewares/auth";
import { requireRoleEntity } from "../../middlewares/requireRoleEntity";
import { profileUploads } from "../../middlewares/uploads";
import { CompanyController } from "../../controllers/user/Company.controller";

const router = Router()

router.patch("/",
    auth(["company"]),
    requireRoleEntity(["company"]),
    body('name').notEmpty().withMessage('El nombre es obligatorio').isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
    body('description').trim().notEmpty().withMessage('La descripción es obligatoria').isLength({ max: 500 }).withMessage('Máximo 500 caracteres'),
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
    body('sectorId').isInt().withMessage('Debe ser un número válido').withMessage('El sector es obligatorio'),
    body('companySizeId').isInt().withMessage('Debe ser un número válido').withMessage('El tamaño de empresa es obligatorio'),
    handleInputErrors,
    validateCatalogCompany,
    CompanyController.updateProfile
)

router.patch('/update-rfc',
    auth(["company"]),
    requireRoleEntity(["company"]),
    profileUploads("company").fields([
        { name: "proofOfTaxStatus", maxCount: 1 }
    ]),
    validateCompanyTaxFormat,
    body('rfc')
        .notEmpty().withMessage('El RFC es obligatorio')
        .trim()
        .toUpperCase()
        .matches(/^[A-ZÑ&]{3,4}[0-9]{6}[A-Z0-9]{3}$/)
        .withMessage('El RFC ingresado no es válido. Debe tener el formato: EXT990101NI1'),
    handleInputErrors,
    CompanyController.updateRfc
)

export default router