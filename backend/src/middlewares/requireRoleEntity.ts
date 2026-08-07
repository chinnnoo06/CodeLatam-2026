import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/error";
import { candidateRepository } from "../repositories/user/candidate/Candidate.repository";
import { companyRepository } from "../repositories/user/Company.repository";
import Candidate from "../models/user/candidate/Candidate";
import Company from "../models/user/Company";
import { UserRole } from "../types/user/user.type";

declare global {
    namespace Express {
        interface Request {
            candidate?: Candidate
        }
    }
}

declare global {
    namespace Express {
        interface Request {
            company?: Company
        }
    }
}
export function requireRoleEntity(roles: UserRole[]) {

    return async (req: Request, res: Response, next: NextFunction) => {

        try {
            if (!req.user) {
                throw new HttpError(401, "No autenticado")
            }

            if (!roles.includes(req.user.role as UserRole)) {
                throw new HttpError(403, "Rol incorrecto")
            }

            if (req.user.role === "candidate") {

                const candidate = await candidateRepository.findByUserId(+req.user.id)

                if (!candidate) {
                    throw new HttpError(404, "Candidato no existe")
                }

                req.candidate = candidate
            }

            if (req.user.role === "company") {

                const company = await companyRepository.findByUserId(+req.user.id)

                if (!company) {
                    throw new HttpError(404, "Empresa no existe")
                }

                req.company = company
            }

            next();

        } catch (error) {
            next(error)
        }

    }

}