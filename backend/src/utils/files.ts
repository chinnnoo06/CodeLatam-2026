import fs from "fs";
import { MulterFiles } from "../types/multer/multer.type";

export const deleteSingleUploadedFile = (file: Express.Multer.File) => {
  if (!file) return;

  try {

    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    console.log("Eliminado:", file.path);

  } catch (err) {
    console.error(err);
  }
};

export const deleteAllUploadedFiles = (files?: MulterFiles) => {

    if (!files) return

    Object.values(files).forEach((arr) => {

        arr?.forEach((file) => {
            deleteSingleUploadedFile(file)
        })

    })
}