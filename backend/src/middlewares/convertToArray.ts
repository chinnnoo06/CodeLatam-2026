import type { NextFunction, Request, Response } from "express";

export const parseArrayField = (fieldName: string) => {
    return (req: Request, res: Response, next: NextFunction) => {
        let value = req.body[fieldName];

        if (!value) {
            req.body[fieldName] = [];
            return next();
        }

        if (typeof value === 'string') {
            try {
                const parsed = JSON.parse(value);
                req.body[fieldName] = Array.isArray(parsed)
                    ? parsed.map((id: any) => +id)
                    : [+parsed];
            } catch {
                req.body[fieldName] = value.split(',').map((id: string) => +id.trim());
            }
        } else if (Array.isArray(value)) {
            req.body[fieldName] = value.map((id: any) => +id);
        }

        next();
    }
}