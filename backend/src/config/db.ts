import { Sequelize } from 'sequelize-typescript';
import dotenv from 'dotenv'
import { IS_PROD } from './env';

dotenv.config()

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL no definida");
}


const db = new Sequelize(process.env.DATABASE_URL, {
    logging: false,
    models: [
        IS_PROD
            ? __dirname + '/../models/**/*.js'
            : __dirname + '/../models/**/*.ts'
    ]
});

export default db;
