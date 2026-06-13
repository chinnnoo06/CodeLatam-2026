import type { NextFunction, Request, Response } from "express"
import { MulterFiles } from "../types/multer/multer.type";
import { AuthService } from "../services/Auth.service";
import { LoginDto, RegisterAdminDto, RegisterCandidateDto, RegisterCompanyDto, SaveNewPasswordDto } from "../types/auth/auth.dto";
import { EmailDto, TokenDto } from "../types/common/common.dto";

export class AuthController {

    static createAdminAccount = async (req: Request<{}, {}, RegisterAdminDto>, res: Response, next: NextFunction) => {
        if (process.env.NODE_ENV === "production") {
            return res.status(404).end()
        }

        const data = req.body

        const files = req.files as MulterFiles | undefined;

        try {
            await AuthService.createAdminAccountService(data, files)

            return res.status(201).json({ message: "Cuenta creada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static createCandidateAccount = async (req: Request<{}, {}, RegisterCandidateDto>, res: Response, next: NextFunction) => {
        const data = req.body

        const files = req.files as MulterFiles | undefined;

        try {
            await AuthService.createCandidateAccountService(data, files)

            return res.status(201).json({ message: "Cuenta creada correctamente, revise su correo para verificarla" });
        } catch (error) {
            next(error)
        }
    }

    static createCompanyAccount = async (req: Request<{}, {}, RegisterCompanyDto>, res: Response, next: NextFunction) => {
        const data = req.body

        const files = req.files as MulterFiles;

        try {
            await AuthService.createCompanyAccountService(data, files)

            return res.status(201).json({ message: "Cuenta creada correctamente, revise su correo para verificarla" });
        } catch (error) {
            next(error)
        }
    }

    static confirmAccount = async (req: Request<{}, {}, TokenDto>, res: Response, next: NextFunction) => {
        const { token } = req.body

        try {
            await AuthService.confirmAccountService(token)

            return res.status(200).json({ message: "Cuenta confirmada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static forwardVerificationEmail = async (req: Request<{}, {}, EmailDto>, res: Response, next: NextFunction) => {
        const { email } = req.body

        try {
            await AuthService.forwardVerificationEmailService(email)

            return res.status(200).json({ message: "Correo de verificación reenviado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static login = async (req: Request<{}, {}, LoginDto>, res: Response, next: NextFunction) => {
        const data = req.body

        try {
            const sessionInfo = await AuthService.loginService(data)

            return res.status(200).json({
                message: "Sesión creada correctamente",
                role: sessionInfo.role,
                token: sessionInfo.token
            });
        } catch (error) {
            next(error)
        }
    }

    static sendRecoverPasswordEmail = async (req: Request<{}, {}, EmailDto>, res: Response, next: NextFunction) => {
        const { email } = req.body

        try {
            await AuthService.sendRecoverPasswordEmailService(email)

            return res.status(200).json({ message: "Correo para restablecer contraseña enviado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static verifyRecoverPasswordToken = async (req: Request<{}, {}, TokenDto>, res: Response, next: NextFunction) => {
        const { token } = req.body

        try {
            await AuthService.verifyRecoverPasswordTokenService(token)

            return res.status(200).json({ message: "Token validado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static saveNewPassword = async (req: Request<{}, {}, SaveNewPasswordDto>, res: Response, next: NextFunction) => {
        const data = req.body

        try {
            await AuthService.saveNewPasswordService(data)

            return res.status(200).json({ message: "Contraseña restablecida correctamente" });
        } catch (error) {
            next(error)
        }
    }
}