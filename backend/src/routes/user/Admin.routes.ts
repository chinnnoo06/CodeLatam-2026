import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { AdminController } from "../../controllers/Admin.controller";

const router = Router()

router.get("/companies/verification-pending-rfc",
    auth(['admin']),
    AdminController.getUnverifiedRfcCompanies
)

router.post("/companies/:companyId/verify-rfc",
    auth(['admin']),
    AdminController.verifyCompanyRfc
)

router.post("/companies/:companyId/reject-rfc",
    auth(['admin']),
    AdminController.rejectCompanyRfc
)

export default router