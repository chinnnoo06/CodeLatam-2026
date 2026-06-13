import { Router } from "express";
import { CatalogController } from "../controllers/Catalog.controller";

const router = Router()

router.get("/company",
    CatalogController.getCatalogCompanyForm
)

router.get("/candidate",
    CatalogController.getCatalogCandidateForm
)

router.get("/technologies",
    CatalogController.getTechnologies
)

router.get("/vacancy",
    CatalogController.getCatalogVacancyForm
)

export default router