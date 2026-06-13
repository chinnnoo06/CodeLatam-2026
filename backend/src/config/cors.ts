import { CorsOptions } from "cors";

export const corsOptions: CorsOptions = {
    origin: function (origin, callback) {

        const whiteList = [process.env.FRONTEND_URL]
        if (!origin) {
            return callback(null, true)
        }

        if (whiteList.includes(origin)) {
            callback(null, true)
        } else {
            console.log("❌ CORS bloqueado:", origin)
            callback(new Error("Error de CORS"))
        }
    },
    credentials: true
}