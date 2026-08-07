
import multer from "multer"
import fs from "fs"
import path from "path"

import { UPLOADS_PATH } from "../config/env"

import { UserRole } from "../types/user/user.type";
import { RequestWithUser } from "../types/express/user/user";

export const profileUploads = (context: UserRole) => {
    return multer({
        storage: multer.diskStorage({
            destination: (req, file, cb) => {
                let folder = "profiles";

                if (context === "admin") {
                    folder = "profiles/admin";
                }

                if (context === "candidate") {
                    folder = file.fieldname === "cv"
                        ? "profiles/candidate/cv"
                        : "profiles/candidate";
                }

                if (context === "company") {
                    folder = file.fieldname === "proofOfTaxStatus"
                        ? "profiles/company/tax"
                        : "profiles/company";
                }

                const dir = path.resolve(UPLOADS_PATH, folder);

                if (!fs.existsSync(dir)) {
                    fs.mkdirSync(dir, { recursive: true });
                }

                cb(null, dir);
            },

            filename: (req, file, cb) => {
                const timestamp = Date.now();
                const random = Math.round(Math.random() * 1e9);
                const ext = path.extname(file.originalname);

                cb(null, `${timestamp}-${random}${ext}`);
            }
        })
    });
};

export const updateProfilePhotoUploads = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            const user = (req as RequestWithUser).user;

            let folder = "profiles";

            if (user.role === "admin") folder = "profiles/admin";
            if (user.role === "candidate") folder = "profiles/candidate";
            if (user.role === "company") folder = "profiles/company";

            const dir = path.resolve(UPLOADS_PATH, folder);

            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            cb(null, dir);
        },

        filename: (req, file, cb) => {
            const timestamp = Date.now();
            const random = Math.round(Math.random() * 1e9);
            const ext = path.extname(file.originalname);

            cb(null, `${timestamp}-${random}${ext}`);
        }
    })
});

export const publicationUploads = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            let folder = "publications";

            const dir = path.resolve(UPLOADS_PATH, folder);

            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            cb(null, dir);
        },

        filename: (req, file, cb) => {
            const timestamp = Date.now();
            const random = Math.round(Math.random() * 1e9);
            const ext = path.extname(file.originalname);

            cb(null, `${timestamp}-${random}${ext}`);
        }
    })
});