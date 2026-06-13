import { Sequelize } from 'sequelize-typescript';
import dotenv from 'dotenv'

dotenv.config()

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL no definida");
}

const isProd = process.env.NODE_ENV === "production";

const db = new Sequelize(process.env.DATABASE_URL, {
    logging: false,
    models: [
        isProd
            ? __dirname + '/../models/**/*.js'
            : __dirname + '/../models/**/*.ts'
    ]
});

export default db;
