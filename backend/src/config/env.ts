import dotenv from "dotenv";
dotenv.config();

export const UPLOADS_PATH = process.env.UPLOADS_PATH || 'src/uploads'
export const SECRET_KEY = process.env.SECRET_KEY!
export const FRONTEND_URL = process.env.FRONTEND_URL!
export const PORT = process.env.PORT!