import { Request, Response, NextFunction } from "express";
import path from "path";
import sharp from "sharp";
import fs from "fs";
import { MulterFiles } from "../types/multer/multer.type";
import { deleteSingleUploadedFile } from "../utils/files";

export const converToWebP = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const filesObj = req.files as MulterFiles | undefined;

        if (!filesObj) return next();

        const filesToProcess = [
            ...(filesObj.profilePhoto ?? []),
            ...(filesObj.publicationPhotos ?? [])
        ];

        if (filesToProcess.length === 0) return next();

        for (const file of filesToProcess) {
            const ext = path.extname(file.path).toLowerCase();

            // Saltar si ya es WebP
            if (ext === ".webp") {
                console.log(`Saltando conversión porque ya es WebP: ${file.filename}`);
                continue;
            }

            const outputPath = file.path.replace(path.extname(file.path), ".webp");

            let converted = false;
            let attempts = 0;
            const maxAttempts = 3;

            while (!converted && attempts < maxAttempts) {
                try {
                    attempts++;

                    await sharp(file.path)
                        .rotate()
                        .webp({ quality: 80 })
                        .toFile(outputPath);

                    // Borrar archivo original si existe
                    try {
                        if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
                    } catch (unlinkErr) {
                        console.warn(`⚠ No se pudo eliminar el archivo original:`, unlinkErr);
                    }

                    // Actualizar req.file al nuevo archivo
                    file.path = outputPath;
                    file.filename = path.basename(outputPath);

                    console.log(`Convertido a WebP: ${file.filename} (Intento ${attempts})`);
                    converted = true;

                } catch (err) {
                    console.warn(
                        `Error convirtiendo ${file.filename} a WebP (Intento ${attempts}):`,
                        err
                    );

                    if (attempts >= maxAttempts) {
                        deleteSingleUploadedFile(file)
                        return res.status(500).json({
                            status: "error",
                            message: `No se pudo convertir la imagen ${file.filename}. Intenta nuevamente.`,
                        });
                    }
                }
            }
        }

        next();
    } catch (err) {
        console.error("Error inesperado en la conversión a WebP:", err);
        return res.status(500).json({
            status: "error",
            message: "Error inesperado al procesar las imágenes. Intenta nuevamente."
        });
    }
};