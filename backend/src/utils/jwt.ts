import jwt from 'jsonwebtoken'
import { SECRET_KEY } from '../config/env'
import { UserPayload } from '../types/user/user.type'

export const generateJWT = (payload: UserPayload) => {

    const token = jwt.sign(payload, SECRET_KEY, {
        expiresIn: '180d'
    })
    return token
}