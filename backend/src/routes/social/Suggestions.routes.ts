import { Router } from "express";
import { query } from "express-validator";
import { auth } from "../../middlewares/auth";
import { SuggestionsController } from "../../controllers/social/Suggestions.controller";
import { handleInputErrors } from "../../middlewares/reqValidation";
import { requireRoleEntity } from "../../middlewares/requireRoleEntity";

const router = Router()

router.get("/university",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    SuggestionsController.getUsersByUniversitySuggestions
)

router.get("/state",
    auth(['candidate']),
    requireRoleEntity(['candidate']),
    SuggestionsController.getUsersByStateSuggestions
)

router.get("/candidates",
    auth(['candidate', 'company']),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    SuggestionsController.getCandidatesSuggestions
)

router.get("/companies",
    auth(['candidate', 'company']),
    query('cursor').optional().isInt({ min: 1 }).withMessage('Número de cursor no válido'),
    handleInputErrors,
    SuggestionsController.getCompaniesSuggestions
)

router.get("/top",
    auth(['candidate', 'company']),
    SuggestionsController.getTopUsersSuggestions
)

export default router