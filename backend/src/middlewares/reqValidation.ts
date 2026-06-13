import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { deleteAllUploadedFiles, deleteSingleUploadedFile } from "../utils/files";
import { MulterFiles } from "../types/multer/multer.type";

export const handleInputErrors = (req: Request, res: Response, next: NextFunction) => {
    let errors = validationResult(req)

    if (!errors.isEmpty()) {
        const files = req.files as MulterFiles;

        if (files) {
            deleteAllUploadedFiles(files)
        }

        return res.status(400).json({ errors: errors.array() })
    }

    next()
}

export const validateCompanyTaxFormat = (req: Request, res: Response, next: NextFunction) => {

    const files = req.files as MulterFiles;

    if (!files?.proofOfTaxStatus?.[0]) {

        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "El PDF proofOfTaxStatus es obligatorio" }
            ]
        });
    }

    const pdfFile = files.proofOfTaxStatus[0];

    if (pdfFile.mimetype !== "application/pdf") {
        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "proofOfTaxStatus debe ser un archivo PDF" }
            ]
        });
    }

    next();
};

export const validateProfilePhotoFormat = (req: Request, res: Response, next: NextFunction) => {

    const files = req.files as MulterFiles | undefined;

    if (!files?.profilePhoto?.[0]) {
        return next();
    }

    const imageFile = files.profilePhoto[0]

    if (imageFile.mimetype !== "image/jpeg" &&
        imageFile.mimetype !== "image/jpg" &&
        imageFile.mimetype !== "image/webp") {

        deleteSingleUploadedFile(imageFile);

        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "Formato del archivo de la imagen de perfil invalido, debe ser (jpeg, jpg, webp)." }
            ]
        });
    }

    next();
};

export const validateCandidateCvFormat = (req: Request, res: Response, next: NextFunction) => {

    const files = req.files as MulterFiles | undefined;

    if (!files?.cv?.[0]) {
        return next();
    }

    const pdfFile = files.cv[0];

    if (pdfFile.mimetype !== "application/pdf") {
        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "Cv debe ser un archivo PDF" }
            ]
        });
    }

    next();
};

export const validatePublicationPhotosFormat = (req: Request, res: Response, next: NextFunction) => {
const files = req.files as MulterFiles | undefined;

    const imagesFiles = files?.publicationPhotos;

    if (!imagesFiles || imagesFiles.length === 0) {
        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "Debe haber al menos una foto para la publicación" }
            ]
        });
    }

    const allowedFormats = [
        "image/jpeg",
        "image/jpg",
        "image/webp"
    ];

    const invalidFile = imagesFiles.find(file => 
        !allowedFormats.includes(file.mimetype)
    );

    if (invalidFile) {
        deleteAllUploadedFiles(files);

        return res.status(400).json({
            errors: [
                { msg: "Uno o más archivos tienen un formato inválido, debe ser (jpeg, jpg, webp)." }
            ]
        });
    }

    next();
};
