
import morgan from 'morgan'
import colors from 'colors'
import express from 'express'
import path from 'path'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import 'dotenv/config'

import db from './config/db';
import { corsOptions } from './config/cors'
import { errorHandler } from './middlewares/error'
import { startCleanExpiredTokensJob } from "./jobs/cleanTokens.job"

import authRouter from './routes/Auth.routes'
import catalogRouter from './routes/Catalog.routes'
import userRouter from './routes/User.routes'
import candidateRouter from './routes/Candidate.routes'
import companyRouter from './routes/Company.routes'
import adminRouter from './routes/Admin.routes'
import followRouter from './routes/Follow.routes'
import publicationRouter from './routes/Publication.routes'
import vacancyRouter from './routes/Vacancy.routes'

export const connectDB = async () => {
    try {
        await db.authenticate()
        db.sync()
        console.log(colors.magenta.bold("Conexión exitosa a la BD"))

        startCleanExpiredTokensJob();
    } catch (error) {
        console.log(colors.red.bold("Hubo un error al conectar a la BD"))
    }
}

const server = express();

server.use(cookieParser());

connectDB()

server.use(express.json())
server.use(cors(corsOptions))

server.use(morgan('dev'))

server.use(
    '/uploads',
    express.static(path.join(__dirname, 'uploads'))
)

server.use('/api/auth', authRouter)
server.use('/api/catalog', catalogRouter)
server.use('/api/user', userRouter)
server.use('/api/candidate', candidateRouter)
server.use('/api/company', companyRouter)
server.use('/api/admin', adminRouter)
server.use('/api/follow', followRouter)
server.use('/api/publication', publicationRouter)
server.use('/api/vacancy', vacancyRouter)

server.use(errorHandler);

export default server