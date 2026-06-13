import type { NextFunction, Request, Response } from "express"
import { MulterFiles } from "../types/multer/multer.type";
import { RequestWithUser } from "../types/express/request";
import { UserService } from "../services/User.service";
import { UpdatePasswordDto, UserNameDto } from "../types/user/user.dto";
import { EmailDto, TokenDto } from "../types/common/common.dto";

export class UserController {

    static getActiveProfile = async (req: RequestWithUser, res: Response, next: NextFunction) => {
        const data = req.user

        try {
            const profile = await UserService.getActiveProfileService(data)

            return res.status(200).json({
                status: "success",
                profile
            });
        } catch (error) {
            next(error)
        }
    }

    static getProfile = async (req: RequestWithUser<{ publicId: string }>, res: Response, next: NextFunction) => {
        const { publicId } = req.params
        const user = req.user

        try {
            const data = await UserService.getProfileService(user, publicId)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static updatePassword = async (req: RequestWithUser<{}, {}, UpdatePasswordDto>, res: Response, next: NextFunction) => {
        const data = req.body
        const id = req.user.id

        try {
            await UserService.updatePasswordService(data, id)

            return res.status(200).json({ message: "Contraseña actualizada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateEmail = async (req: RequestWithUser<{}, {}, EmailDto>, res: Response, next: NextFunction) => {
        const { email } = req.body
        const id = req.user.id

        try {
            await UserService.updateEmailService(email, id)

            return res.status(200).json({ message: "Revise su nuevo correo para verificar el cambio" });
        } catch (error) {
            next(error)
        }
    }

    static confirmUpdateEmail = async (req: RequestWithUser<{}, {}, TokenDto>, res: Response, next: NextFunction) => {
        const { token } = req.body
        const id = req.user.id

        try {
            await UserService.confirmUpdateEmailService(token, id)

            return res.status(200).json({ message: "Correo actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateUserName = async (req: RequestWithUser<{}, {}, UserNameDto>, res: Response, next: NextFunction) => {
        const { userName } = req.body
        const id = req.user.id

        try {
            await UserService.updateUserNameService(userName, id)

            return res.status(200).json({ message: "Nombre de usuario actualizado correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static updateProfilePhoto = async (req: RequestWithUser, res: Response, next: NextFunction) => {
        const files = req.files as MulterFiles
        const user = req.user

        try {
            await UserService.updateProfilePhotoService(files, user)

            return res.status(200).json({ message: "Foto de perfil actualizada correctamente" });
        } catch (error) {
            next(error)
        }
    }

    static deleteProfilePhoto = async (req: RequestWithUser, res: Response, next: NextFunction) => {
        const user = req.user

        try {
            await UserService.deleteProfilePhotoService(user)

            return res.status(200).json({ message: "Foto de perfil eliminada correctamente" });
        } catch (error) {
            next(error)
        }
    }
}