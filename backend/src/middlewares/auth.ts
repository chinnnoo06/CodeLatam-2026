import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'
import { SECRET_KEY } from "../config/env";
import User from "../models/user/User";
import { HttpError } from "../utils/error";
import { UserPayload, UserRole } from "../types/user/user.type";

declare global {
    namespace Express {
        interface Request {
            user?: UserPayload
        }
    }
}

export function auth(allowedRoles: UserRole[] = []) {
    return async function (req: Request, res: Response, next: NextFunction) {
        let token: string | null = null;

        if (req.cookies?.token) {
            token = req.cookies.token;
        }

        if (!token && req.headers.authorization) {
            const bearer = req.headers.authorization;
            if (bearer.startsWith("Bearer ")) {
                token = bearer.split(" ")[1];
            }
        }

        if (!token) {
            throw new HttpError(403, "No hay token")
        }
        
        try {

            const decode = jwt.verify(token, SECRET_KEY) as UserPayload

            const user = await User.findByPk(decode.id, {
                attributes: ['id', 'role']
            })

            if (!user) {
                throw new HttpError(401, "Token inválido")
            }

            const payload: UserPayload = {
                id: user.id,
                role: user.role as UserRole,
            };

            if (allowedRoles.length > 0 && !allowedRoles.includes(user.role as UserRole)) {
                throw new HttpError(403, "No autorizado")
            }

            req.user = payload

            next();
        } catch (error) {
            next(error)
        }
    };
}

