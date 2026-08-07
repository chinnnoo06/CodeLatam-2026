import fs from "fs";
import path from "path";

import { UPLOADS_PATH } from "../../config/env";

import Candidate from "../../models/user/candidate/Candidate";
import User from "../../models/user/User";

import { AuthEmail } from "../../emails/AuthEmail";

import { candidateRepository } from "../../repositories/user/candidate/Candidate.repository";
import { companyRepository } from "../../repositories/user/Company.repository";
import { followRepository } from "../../repositories/social/Follow.repository";
import { userRepository } from "../../repositories/user/User.repository";
import { workExperienceRepository } from "../../repositories/user/candidate/WorkExperience.repository";

import { UpdatePasswordDto } from "../../types/user/user.dto";

import { UserPayload } from "../../types/user/user.type";
import { EmailTokenData } from "../../types/email/email.type";
import { UserRole } from "../../types/enums/user.enum";
import { MulterFiles } from "../../types/multer/multer.type";

import { checkPassword, hashPassword } from "../../utils/auth";
import { HttpError } from "../../utils/error";
import { deleteSingleUploadedFile } from "../../utils/files";
import { generateUniqueToken, hashToken } from "../../utils/token";

const profilePhotoDir = path.resolve(UPLOADS_PATH, "profiles");

export class UserService {

    static getActiveProfile = async (data: UserPayload) => {

        if (data.role === UserRole.CANDIDATE) {
            const candidate = await candidateRepository.getActiveProfileQuery(+data.id)

            if (!candidate) {
                throw new HttpError(404, "No existe el usuario")
            }

            return candidate
        }

        if (data.role === UserRole.COMPANY) {
            const company = await companyRepository.getActiveProfileQuery(+data.id)

            if (!company) {
                throw new HttpError(404, "No existe el usuario")
            }

            return company
        }

        if (data.role === UserRole.ADMIN) {
            return {
                id: data.id,
                role: data.role
            }
        }
    }

    static getProfile = async (user: UserPayload, publicId: string) => {
        const userProfile = await userRepository.findByPublicId(publicId)

        if (!userProfile) throw new HttpError(404, "No existe el usuario")

        const [followStatus, stats] = await Promise.all([
            followRepository.getFollowStatusQuery(user.id, userProfile.id),
            userRepository.getProfileStatsQuery(userProfile.id)
        ])

        if (userProfile.role === UserRole.CANDIDATE) {
            let candidate: Candidate | null
            let profileType: 'full' | 'minimal'

            if (user.id === userProfile.id || user.role === UserRole.COMPANY) {
                candidate = await candidateRepository.getProfileByOwnerOrCompanyQuery(userProfile.id)
                profileType = 'full'
            } else {
                profileType = 'minimal'
                candidate = await candidateRepository.getProfileByCandidateQuery(userProfile.id)
            }

            if (!candidate) { throw new HttpError(404, "No existe el usuario") }

            const [workExperiences, technologiesSkills] = await Promise.all([
                workExperienceRepository.getWorkExperiencesQuery(candidate.id),
                candidateRepository.getTechnologiesSkillsQuery(candidate.id)
            ])

            return {
                type: 'candidate',
                candidate,
                profileType,
                workExperiences,
                technologiesSkills,
                stats,
                followStatus
            }
        }

        if (userProfile.role === UserRole.COMPANY) {
            const company = await companyRepository.getProfileQuery(userProfile.id)

            if (!company) throw new HttpError(404, "No existe el usuario")

            return {
                type: 'company',
                company,
                stats,
                followStatus
            }
        }

        throw new HttpError(400, "Rol no soportado")
    }

    static updatePassword = async (data: UpdatePasswordDto, id: User['id']) => {
        const user = await userRepository.findById(id)

        if (!user) throw new HttpError(404, "No existe User")

        const isPasswordCorrect = await checkPassword(data.actualPassword, user.password)

        if (!isPasswordCorrect) {
            throw new HttpError(400, "Contraseña incorrecta")
        }

        const verifyPwd = await checkPassword(data.newPassword, user.password)

        if (verifyPwd) {
            throw new HttpError(400, "La contraseña nueva no puede ser igual que la anterior")
        }

        const newPassword = await hashPassword(data.newPassword)

        user.password = newPassword

        await user.save()
    }

    static updateEmail = async (email: User['email'], id: User['id']) => {
        let emailNewEmailData: EmailTokenData

        const user = await userRepository.findById(id)

        if (!user) throw new HttpError(404, "No existe User")

        if (user.email === email) {
            throw new HttpError(400, "Ingresa un correo diferente al actual")
        }

        const userExist = await userRepository.findByEmail(email)

        if (userExist && userExist.id !== user.id) {
            throw new HttpError(409, "Ese correo ya está registrado")
        }

        const { token, hashed } = await generateUniqueToken(
            (token) => userRepository.findNewEmailToken(token)
        )

        user.newEmail = email
        user.newEmailToken = hashed
        user.newEmailTokenExpiresAt = new Date(Date.now() + 1000 * 60 * 10)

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

        emailNewEmailData = {
            email: user.newEmail,
            name,
            token
        }

        try {
            await AuthEmail.sendConfirmationNewEmailTokenEmail(emailNewEmailData)
        } catch (error) {
            console.error("Error enviando email:", (error as Error).message)
        }
    }

    static confirmUpdateEmail = async (token: User['newEmailToken'], id: User['id']) => {
        const user = await userRepository.findById(id)

        if (!user) throw new HttpError(404, "No existe User")

        if (!user.newEmailToken) {
            throw new HttpError(400, "No hay solicitud de cambio de correo")
        }

        if (!token) {
            throw new HttpError(400, "Token inválido")
        }

        const hashed = hashToken(token)

        if (user.newEmailToken !== hashed) {
            throw new HttpError(400, "Token inválido")
        }

        if (user.newEmailTokenExpiresAt && user.newEmailTokenExpiresAt < new Date()) {
            throw new HttpError(400, "Token expirado")
        }

        if (!user.newEmail) {
            throw new HttpError(400, "No hay nuevo correo")
        }

        user.email = user.newEmail
        user.newEmail = null
        user.newEmailToken = null
        user.newEmailTokenExpiresAt = null

        await user.save()
    }

    static updateUserName = async (userName: User['userName'], id: User['id']) => {
        const user = await userRepository.findById(id)

        if (!user) throw new HttpError(404, "No existe User")

        if (user.userName === userName) {
            throw new HttpError(400, "Ingresa un nombre de usuario diferente al actual")
        }

        const userExist = await userRepository.findByUserName(userName)

        if (userExist && userExist.id !== user.id) {
            throw new HttpError(409, "Ese nombre de usuario ya está registrado")
        }

        user.userName = userName

        await user.save()
    }

    static updateProfilePhoto = async (files: MulterFiles, userPayload: UserPayload) => {
        const file = files?.profilePhoto?.[0]

        if (!file) throw new HttpError(400, "La imagen es obligatoria")

        let oldImage: string

        try {
            const user = await userRepository.findById(userPayload.id)

            if (!user) throw new HttpError(404, "No existe el usuario")

            oldImage = user.profilePhoto

            const newImage = file.filename

            user.profilePhoto = newImage

            await user.save()
        } catch (error) {
            deleteSingleUploadedFile(file)
            throw error
        }

        if (oldImage && oldImage !== "defaultProfile.webp") {
            let roleFolder = "admin"
            if (userPayload.role === UserRole.CANDIDATE) roleFolder = "candidate"
            else if (userPayload.role === UserRole.COMPANY) roleFolder = "company"

            const filePath = path.join(profilePhotoDir, roleFolder, oldImage)
            try {
                fs.unlinkSync(filePath);
                console.log(`Imagen eliminada: ${oldImage}`);
            } catch (err: any) {
                console.error(`Error eliminando ${oldImage}`);
            }
        }
    }

    static deleteProfilePhoto = async (userPayload: UserPayload) => {
        let oldImage: string

        const user = await userRepository.findById(userPayload.id)

        if (!user) throw new HttpError(404, "No existe el usuario")

        oldImage = user.profilePhoto

        user.profilePhoto = "defaultProfile.webp"
        await user.save()

        if (oldImage && oldImage !== "defaultProfile.webp") {
            let roleFolder = "admin"
            if (userPayload.role === UserRole.CANDIDATE) roleFolder = "candidate"
            else if (userPayload.role === UserRole.COMPANY) roleFolder = "company"

            const filePath = path.join(profilePhotoDir, roleFolder, oldImage)
            try {
                fs.unlinkSync(filePath);
                console.log(`Imagen eliminada: ${oldImage}`);
            } catch (err: any) {
                console.error(`Error eliminando ${oldImage}`);
            }
        }
    }

    static searchUsers = async (userId: UserPayload['id'], search: string, cursor: number | null, limit: number) => {
        const usersList = await userRepository.searchUsersQuery(userId, search, cursor, limit + 1)

        const hasMore = usersList.length > limit;

        const slicedUsers = usersList.slice(0, limit);

        const userIds = slicedUsers.map(u => u.id)

        const [followingRelations, followedByRelations, mutuaFollowlCounts] = await Promise.all([
            followRepository.getFollowRelations(userId, userIds),
            followRepository.getFollowedByRelations(userId, userIds),
            followRepository.getMutualFollowsCountRelations(userId, userIds)
        ]);

        const followingSet = new Set(followingRelations.map(r => r.followedId))
        const followedBySet = new Set(followedByRelations.map(r => r.followerId))
        const mutualMap = new Map(mutuaFollowlCounts.map(m => [m.followedId, m.mutualFollows]))

        const nextCursor: number | null = hasMore ? slicedUsers[slicedUsers.length - 1].id : null

        const mappedUsers = slicedUsers.map(u => ({
            ...u,
            mutualFollows: mutualMap.get(u.id) ?? 0,
            followStatus: {
                isFollowing: followingSet.has(u.id),
                isFollowedBy: followedBySet.has(u.id)
            }
        }));

        return {
            users: mappedUsers,
            hasMore,
            nextCursor
        }
    }
}