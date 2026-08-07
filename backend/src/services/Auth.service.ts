import db from "../config/db";

import { AuthEmail } from "../emails/AuthEmail";

import User from "../models/user/User";

import { adminRepository } from "../repositories/Admin.repository";
import { candidateRepository } from "../repositories/user/candidate/Candidate.repository";
import { companyRepository } from "../repositories/user/Company.repository";
import { notificationRepository } from "../repositories/social/Notification.repository";
import { userRepository } from "../repositories/user/User.repository";

import { LoginDto, RegisterAdminDto, RegisterCandidateDto, RegisterCompanyDto, SaveNewPasswordDto } from "../types/auth/auth.dto";

import { EmailTokenData } from "../types/email/email.type";
import { RFCVerificationStatus } from "../types/enums/company.enum";
import { UserRole } from "../types/enums/user.enum";
import { MulterFiles } from "../types/multer/multer.type";

import { checkPassword, hashPassword } from "../utils/auth";
import { HttpError } from "../utils/error";
import { deleteAllUploadedFiles } from "../utils/files";
import { generateJWT } from "../utils/jwt";
import { generateUniqueToken, hashToken } from "../utils/token";


export class AuthService {

    static createAdminAccount = async (data: RegisterAdminDto, files: MulterFiles | undefined) => {
        const t = await db.transaction()

        try {
            const [userWithEmailExist, userWithUserNameExist] = await Promise.all([
                userRepository.findByEmail(data.email, t),
                userRepository.findByUserName(data.userName, t)
            ]);

            if (userWithEmailExist || userWithUserNameExist) {
                throw new HttpError(
                    409,
                    userWithEmailExist && userWithUserNameExist
                        ? "Correo y nombre de usuario ya registrados"
                        : userWithEmailExist
                            ? "Ese correo ya está registrado"
                            : "Ese nombre de usuario ya está registrado"
                );
            }

            const password = await hashPassword(data.password)

            let profilePhoto = "defaultProfile.webp"

            if (files?.profilePhoto?.[0]) {
                profilePhoto = files.profilePhoto[0].filename
            }

            const user = await userRepository.createUser({
                email: data.email,
                userName: data.userName,
                password,
                profilePhoto: profilePhoto,
                isVerified: true,
                role: UserRole.ADMIN
            }, t)

            await adminRepository.createAdmin({
                userId: user.id,
                name: data.name,
                surname: data.surname,
                employerNumber: data.employerNumber
            }, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            deleteAllUploadedFiles(files);
            throw error
        }
    }

    static createCandidateAccount = async (data: RegisterCandidateDto, files: MulterFiles | undefined) => {
        const t = await db.transaction()
        let emailVerificationData: EmailTokenData

        try {
            const [userWithEmailExist, userWithUserNameExist] = await Promise.all([
                userRepository.findByEmail(data.email, t),
                userRepository.findByUserName(data.userName, t)
            ]);

            if (userWithEmailExist || userWithUserNameExist) {
                throw new HttpError(
                    409,
                    userWithEmailExist && userWithUserNameExist
                        ? "Correo y nombre de usuario ya registrados"
                        : userWithEmailExist
                            ? "Ese correo ya está registrado"
                            : "Ese nombre de usuario ya está registrado"
                );
            }

            const password = await hashPassword(data.password)

            const { token, hashed } = await generateUniqueToken((token) => userRepository.findVerificationToken(token, t))

            let profilePhoto = "defaultProfile.webp"
            let cv: string | undefined

            if (files?.profilePhoto?.[0]) {
                profilePhoto = files.profilePhoto[0].filename
            }

            if (files?.cv?.[0]) {
                cv = files.cv[0].filename
            }

            const user = await userRepository.createUser({
                email: data.email,
                userName: data.userName,
                password,
                profilePhoto: profilePhoto,
                verificationToken: hashed,
                verificationTokenExpiresAt: new Date(Date.now() + 1000 * 60 * 10),
                role: UserRole.CANDIDATE
            }, t)

            const candidate = await candidateRepository.createCandidate({
                userId: user.id,
                name: data.name,
                surname: data.surname,
                aboutMe: data.aboutMe,
                dateOfBirth: data.dateOfBirth,
                address: data.address,
                githubUrl: data.githubUrl || null,
                portfolioUrl: data.portfolioUrl || null,
                cv: cv,
                sexId: data.sexId,
                stateId: data.stateId,
                workingMethodId: data.workingMethodId,
                workdayTypeId: data.workdayTypeId,
                universityId: data.universityId,
                timeToCompleteStudies: data.universityId !== 55 ? data.timeToCompleteStudies : null
            }, t)

            await candidateRepository.addTechnologiesSkills(candidate.id, data.technologiesSkills, t)

            await notificationRepository.createCandidateNotificationPreference(candidate.id, t)

            await t.commit()

            emailVerificationData = {
                email: user.email,
                name: candidate.name,
                token: token
            }
        } catch (error) {
            await t.rollback()
            deleteAllUploadedFiles(files);
            throw error
        }

        try {
            await AuthEmail.sendConfirmationEmail(emailVerificationData)
        } catch (error) {
            console.error("Error enviando email:", error.message)
        }
    }

    static createCompanyAccount = async (data: RegisterCompanyDto, files: MulterFiles) => {
        const t = await db.transaction()
        let emailVerificationData: EmailTokenData

        try {
            const [userWithEmailExist, userWithUserNameExist] = await Promise.all([
                userRepository.findByEmail(data.email, t),
                userRepository.findByUserName(data.userName, t)
            ]);

            if (userWithEmailExist || userWithUserNameExist) {
                throw new HttpError(
                    409,
                    userWithEmailExist && userWithUserNameExist
                        ? "Correo y nombre de usuario ya registrados"
                        : userWithEmailExist
                            ? "Ese correo ya está registrado"
                            : "Ese nombre de usuario ya está registrado"
                );
            }
            const password = await hashPassword(data.password)

            const { token, hashed } = await generateUniqueToken((token) => userRepository.findVerificationToken(token, t))

            let profilePhoto = "defaultProfile.webp"
            let proofOfTaxStatus: string

            if (!files?.proofOfTaxStatus || !files.proofOfTaxStatus[0]) {
                throw new HttpError(400, "El PDF proofOfTaxStatus es obligatorio")
            }

            if (files?.profilePhoto?.[0]) {
                profilePhoto = files.profilePhoto[0].filename
            }

            proofOfTaxStatus = files.proofOfTaxStatus[0].filename

            const user = await userRepository.createUser({
                email: data.email,
                userName: data.userName,
                password,
                profilePhoto: profilePhoto,
                verificationToken: hashed,
                verificationTokenExpiresAt: new Date(Date.now() + 1000 * 60 * 10),
                role: UserRole.COMPANY
            }, t)

            const company = await companyRepository.createCompany({
                userId: user.id,
                name: data.name,
                description: data.description,
                creationDate: data.creationDate,
                webSiteUrl: data.webSiteUrl || null,
                proofOfTaxStatus: proofOfTaxStatus,
                rfc: data.rfc,
                rfcStatus: RFCVerificationStatus.PENDING,
                sectorId: data.sectorId,
                companySizeId: data.companySizeId
            }, t)

            await notificationRepository.createCompanyNotificationPreference(company.id, t)

            await t.commit()

            emailVerificationData = {
                email: user.email,
                name: company.name,
                token: token
            }
        } catch (error) {
            await t.rollback()
            deleteAllUploadedFiles(files);
            throw error
        }

        try {
            await AuthEmail.sendConfirmationEmail(emailVerificationData)
        } catch (error) {
            console.error("Error enviando email:", error.message)
        }
    }

    static confirmAccount = async (token: User['verificationToken']) => {
        if (!token) {
            throw new HttpError(400, "Token inválido")
        }

        const hashed = hashToken(token)

        const user = await userRepository.findVerificationToken(hashed)

        if (!user) throw new HttpError(404, "Token invalido")

        if (user.isVerified) throw new HttpError(400, "La cuenta ya está verificada")

        if (user.verificationTokenExpiresAt && user.verificationTokenExpiresAt < new Date()) {
            throw new HttpError(400, "Token expirado")
        }

        user.isVerified = true
        user.verificationToken = null
        user.verificationTokenExpiresAt = null

        await user.save()
    }

    static forwardVerificationEmail = async (email: User['email']) => {

        let emailVerificationData: EmailTokenData

        const user = await userRepository.findByEmail(email)

        if (!user) {
            throw new HttpError(404, "No existe el usuario")
        }

        if (user.isVerified) {
            throw new HttpError(400, "La cuenta ya está verificada")
        }

        const { token, hashed } = await generateUniqueToken(
            (token) => userRepository.findVerificationToken(token)
        )

        user.verificationToken = hashed
        user.verificationTokenExpiresAt = new Date(Date.now() + 1000 * 60 * 10)

        await user.save()

        let name = ""

        if (user.role === UserRole.CANDIDATE) {

            const candidate = await candidateRepository.findByUserId(user.id)

            if (!candidate) {
                throw new HttpError(404, "No existe el usuario")
            }

            name = candidate.name ?? ""
        }

        if (user.role === UserRole.COMPANY) {

            const company = await companyRepository.findByUserId(user.id)

            if (!company) {
                throw new HttpError(404, "No existe el usuario")
            }

            name = company.name ?? ""
        }

        emailVerificationData = {
            email: user.email,
            name,
            token
        }

        try {
            await AuthEmail.sendConfirmationEmail(emailVerificationData)
        } catch (error: any) {
            console.error("Error enviando email:", error.message)
        }
    }

    static login = async (data: LoginDto) => {
        const user = await userRepository.findByEmail(data.email)

        if (!user) {
            throw new HttpError(404, "No existe el usuario")
        }

        if (user.role === UserRole.CANDIDATE) {
            const candidate = await candidateRepository.findByUserId(user.id)

            if (!candidate) {
                throw new HttpError(500, "Cuenta inválida")
            }
        }

        if (user.role === UserRole.COMPANY) {
            const company = await companyRepository.findByUserId(user.id)

            if (!company) {
                throw new HttpError(500, "Cuenta inválida")
            }
        }

        const isPasswordCorrect = await checkPassword(data.password, user.password)

        if (!isPasswordCorrect) {
            throw new HttpError(400, "Contraseña incorrecta")
        }

        if (!user.isVerified) {
            await this.forwardVerificationEmail(user.email)

            throw new HttpError(400, "Cuenta no verificada. Nuevo código enviado al correo.")
        }

        if (!user.isAccountActive) {
            throw new HttpError(400, "Tu cuenta no tiene permisos para ingresar.")
        }

        const payload = {
            id: user.id,
            role: user.role
        }

        const token = generateJWT(payload)

        return {
            token,
            role: user.role
        }
    }

    static sendRecoverPasswordEmail = async (email: User['email']) => {
        let emailRecoverPasswordData: EmailTokenData

        const user = await userRepository.findByEmail(email)

        if (!user) {
            throw new HttpError(404, "No existe el usuario")
        }

        const { token, hashed } = await generateUniqueToken(
            (token) => userRepository.findResetPasswordToken(token)
        )

        user.resetPasswordToken = hashed
        user.resetPasswordTokenExpiresAt = new Date(Date.now() + 1000 * 60 * 10)

        await user.save()

        let name = ""

        if (user.role === UserRole.CANDIDATE) {

            const candidate = await candidateRepository.findByUserId(user.id)

            if (!candidate) {
                throw new HttpError(404, "No existe el usuario")
            }

            name = candidate.name ?? ""
        }

        if (user.role === UserRole.COMPANY) {

            const company = await companyRepository.findByUserId(user.id)

            if (!company) {
                throw new HttpError(404, "No existe el usuario")
            }

            name = company.name ?? ""
        }

        emailRecoverPasswordData = {
            email: user.email,
            name,
            token
        }

        try {
            await AuthEmail.sendPasswordResetTokenEmail(emailRecoverPasswordData)
        } catch (error) {
            console.error("Error enviando email:", (error as Error).message)
        }
    }

    static verifyRecoverPasswordToken = async (token: User['resetPasswordToken']) => {
        if (!token) {
            throw new HttpError(400, "Token inválido")
        }

        const hashed = hashToken(token)

        const user = await userRepository.findResetPasswordToken(hashed)

        if (!user) throw new HttpError(404, "Token invalido")

        if (user.resetPasswordToken && user.resetPasswordTokenExpiresAt && user.resetPasswordTokenExpiresAt < new Date()) {
            throw new HttpError(400, "Token expirado")
        }

        return user
    }

    static saveNewPassword = async (data: SaveNewPasswordDto) => {
        const user = await this.verifyRecoverPasswordToken(data.token)

        const verifyPwd = await checkPassword(data.newPassword, user.password)

        if (verifyPwd) {
            throw new HttpError(400, "La contraseña nueva no puede ser igual que la anterior")
        }

        const newPassword = await hashPassword(data.newPassword)

        user.password = newPassword
        user.resetPasswordToken = null
        user.resetPasswordTokenExpiresAt = null

        await user.save()
    }
}