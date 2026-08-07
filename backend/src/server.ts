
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
import { startBuildSuggestionsJob } from "./jobs/buildCandidateSuggestions.job"
import { startBuildTopCompaniesJob } from "./jobs/buildTopCompanies.job"
import { startSendNotificationEmailsJob } from "./jobs/sendNotificationEmails.job"
import { startCleanOldNotificationsJob } from "./jobs/cleanOldNotifications.job"

import authRouter from './routes/Auth.routes'
import catalogRouter from './routes/Catalog.routes'
import userRouter from './routes/user/User.routes'
import candidateRouter from './routes/user/Candidate.routes'
import companyRouter from './routes/user/Company.routes'
import adminRouter from './routes/user/Admin.routes'
import followRouter from './routes/social/Follow.routes'
import publicationRouter from './routes/Publication.routes'
import vacancyRouter from './routes/Vacancy.routes'
import socialChatRouter from './routes/social/SocialChat.routes'
import suggestionsRouter from './routes/social/Suggestions.routes'
import notificationRouter from './routes/social/Notification.routes'
import { IS_PROD } from './config/env'

export const connectDB = async () => {
    try {
        await db.authenticate()
        await db.sync({ alter: !IS_PROD })
        console.log(colors.magenta.bold("Conexión exitosa a la BD"))

        startCleanExpiredTokensJob()
        startBuildSuggestionsJob()
        startBuildTopCompaniesJob()
        startSendNotificationEmailsJob()
        startCleanOldNotificationsJob()
    } catch (error) {
        console.log(colors.red.bold("Hubo un error al conectar a la BD"))
        console.error(error)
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
server.use('/api/users', userRouter)
server.use('/api/candidates', candidateRouter)
server.use('/api/companies', companyRouter)
server.use('/api/admin', adminRouter)
server.use('/api/follows', followRouter)
server.use('/api/publications', publicationRouter)
server.use('/api/vacancies', vacancyRouter)
server.use('/api/social-chats', socialChatRouter)
server.use('/api/suggestions', suggestionsRouter)
server.use('/api/notifications', notificationRouter)

server.use(errorHandler);

export default server