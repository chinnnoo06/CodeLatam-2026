import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
import { getEnv } from '../utils/env'

dotenv.config()

type TransportConfig = {
    host: string
    port: number
    auth: {
        user: string
        pass: string
    }
}

const config = (): TransportConfig => {
    return {
        host: getEnv("SMTP_HOST"),
        port: Number(getEnv("SMTP_PORT")),
        auth: {
            user: getEnv("SMTP_USER"),
            pass: getEnv("SMTP_PASS")
        }
    }
}

export const transporter = nodemailer.createTransport(config())