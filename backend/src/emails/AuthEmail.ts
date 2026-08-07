import { transporter } from "../config/nodemailer"
import { EmailTokenData } from "../types/email/email.type"

export class AuthEmail {
    static sendConfirmationEmail = async (user: EmailTokenData) => {
        await transporter.sendMail({
            from: 'CODELATAM <adming@codelatam.net>',
            to: user.email,
            subject: 'CODELATAM - Confirma tu cuenta',
            text: 'CODELATAM - Confirma tu cuenta',
            html: `
            <div style="
                padding:40px;
                font-family: Arial, Helvetica, sans-serif;
            ">

                <div style="
                    max-width:600px;
                    margin:0 auto;
                    background:white;
                    border-radius:10px;
                    overflow:hidden;
                    box-shadow:0 5px 15px rgba(0,0,0,0.2);
                ">

                    <!-- HEADER -->
                    <div style="
                        background:#0B1C26;
                        color:white;
                        padding:25px;
                        text-align:center;
                        font-size:26px;
                        font-weight:bold;
                        letter-spacing:1px;
                    ">
                        <span style="color:white;">CODE</span><span style="color:#F2A922;">MX</span>
                    </div>

                    <!-- CONTENT -->
                    <div style="padding:30px; color:#333;">

                        <h2 style="margin-top:0;">
                            Hola ${user.name}
                        </h2>

                        <p>
                            Has creado tu cuenta en <b>CODELATAM</b>, ya casi está todo listo.
                            Solo debes confirmar tu cuenta.
                        </p>

                        <p>
                            Presiona el siguiente botón:
                        </p>

                        <div style="text-align:center; margin:30px 0;">
                            <a href="${process.env.FRONTEND_URL}/confirm-account"
                            style="
                                background:#F2A922;
                                color:#0B1C26;
                                padding:12px 25px;
                                text-decoration:none;
                                border-radius:6px;
                                font-weight:bold;
                                display:inline-block;
                            ">
                                Confirmar cuenta
                            </a>
                        </div>

                        <p>
                            O ingresa manualmente este código en la página:
                        </p>

                        <div style="
                            background:white;
                            border:2px solid #F2A922;
                            padding:15px;
                            text-align:center;
                            font-size:22px;
                            font-weight:bold;
                            letter-spacing:4px;
                            border-radius:6px;
                            color:#0B1C26;
                        ">
                            ${user.token}
                        </div>

                        <p style="margin-top:20px; color:#555;">
                            ⚠️ Este código expira en <b>10 minutos</b> desde que se generó.
                        </p>

                        <p style="margin-top:30px;">
                            Si no creaste esta cuenta, puedes ignorar este correo.
                        </p>

                    </div>

                    <!-- FOOTER -->
                    <div style="
                        background:#0B1C26;
                        padding:15px;
                        text-align:center;
                        font-size:12px;
                        color:white;
                    ">
                        © <span style="color:white;">CODE</span><span style="color:#F2A922;">MX</span>
                    </div>

                </div>

            </div>
            `
        })

    }

    static sendPasswordResetTokenEmail = async (user: EmailTokenData) => {
        await transporter.sendMail({
            from: 'CODELATAM <adming@codelatam.net>',
            to: user.email,
            subject: 'CODELATAM - Restablece tu contraseña',
            text: 'CODELATAM - Restablece tu contraseña',
            html: `
            <div style="
                padding:40px;
                font-family: Arial, Helvetica, sans-serif;
            ">

                <div style="
                    max-width:600px;
                    margin:0 auto;
                    background:white;
                    border-radius:10px;
                    overflow:hidden;
                    box-shadow:0 5px 15px rgba(0,0,0,0.2);
                ">

                    <!-- HEADER -->
                    <div style="
                        background:#0B1C26;
                        color:white;
                        padding:25px;
                        text-align:center;
                        font-size:26px;
                        font-weight:bold;
                        letter-spacing:1px;
                    ">
                        <span style="color:white;">CODE</span><span style="color:#F2A922;">MX</span>
                    </div>

                    <!-- CONTENT -->
                    <div style="padding:30px; color:#333;">

                        <h2 style="margin-top:0;">
                            Hola ${user.name}
                        </h2>

                        <p>
                            Has solicitado restablecer tu contraseña en <b>CODELATAM</b>.
                        </p>

                        <p>
                            Presiona el siguiente botón:
                        </p>

                        <div style="text-align:center; margin:30px 0;">
                            <a href="${process.env.FRONTEND_URL}/new-password"
                            style="
                                background:#F2A922;
                                color:#0B1C26;
                                padding:12px 25px;
                                text-decoration:none;
                                border-radius:6px;
                                font-weight:bold;
                                display:inline-block;
                            ">
                                Restablecer contraseña
                            </a>
                        </div>

                        <p>
                            E ingresa este código en la página:
                        </p>

                        <div style="
                            background:white;
                            border:2px solid #F2A922;
                            padding:15px;
                            text-align:center;
                            font-size:22px;
                            font-weight:bold;
                            letter-spacing:4px;
                            border-radius:6px;
                            color:#0B1C26;
                        ">
                            ${user.token}
                        </div>

                        <p style="margin-top:20px; color:#555;">
                            ⚠️ Este código expira en <b>10 minutos</b> desde que se generó.
                        </p>

                        <p style="margin-top:30px;">
                            Si no solicitaste este cambio, puedes ignorar este correo.
                        </p>

                    </div>

                    <!-- FOOTER -->
                    <div style="
                        background:#0B1C26;
                        padding:15px;
                        text-align:center;
                        font-size:12px;
                        color:white;
                    ">
                        © <span style="color:white;">CODE</span><span style="color:#F2A922;">MX</span>
                    </div>

                </div>

            </div>
            `
        })
    }

    static sendConfirmationNewEmailTokenEmail = async (user: EmailTokenData) => {
        await transporter.sendMail({
            from: 'CODELATAM <adming@codelatam.net>',
            to: user.email,
            subject: 'CODELATAM - Confirma tu nuevo correo',
            text: 'CODELATAM - Confirma tu nuevo correo',
            html: `
            <div style="
                padding:40px;
                font-family: Arial, Helvetica, sans-serif;
            ">

                <div style="
                    max-width:600px;
                    margin:0 auto;
                    background:white;
                    border-radius:10px;
                    overflow:hidden;
                    box-shadow:0 5px 15px rgba(0,0,0,0.2);
                ">

                    <!-- HEADER -->
                    <div style="
                        background:#0B1C26;
                        color:white;
                        padding:25px;
                        text-align:center;
                        font-size:26px;
                        font-weight:bold;
                        letter-spacing:1px;
                    ">
                        <span style="color:white;">CODE</span><span style="color:#F2A922;">MX</span>
                    </div>

                    <!-- CONTENT -->
                    <div style="padding:30px; color:#333;">

                        <h2 style="margin-top:0;">
                            Hola ${user.name}
                        </h2>

                        <p>
                            Has solicitado cambiar el correo de tu cuenta en <b>CODELATAM</b>.
                        </p>

                        <p>
                            Para confirmar el nuevo correo ingresa este código en la página:
                        </p>

                        <div style="
                            background:white;
                            border:2px solid #F2A922;
                            padding:15px;
                            text-align:center;
                            font-size:22px;
                            font-weight:bold;
                            letter-spacing:4px;
                            border-radius:6px;
                            color:#0B1C26;
                        ">
                            ${user.token}
                        </div>

                        <p style="margin-top:20px; color:#555;">
                            ⚠️ Este código expira en <b>10 minutos</b>.
                        </p>

                        <p style="margin-top:30px;">
                            Si no solicitaste este cambio, puedes ignorar este correo.
                        </p>

                    </div>

                    <!-- FOOTER -->
                    <div style="
                        background:#0B1C26;
                        padding:15px;
                        text-align:center;
                        font-size:12px;
                        color:white;
                    ">
                        © <span style="color:white;">CODE</span><span style="color:#F2A922;">MX</span>
                    </div>

                </div>

            </div>
            `
        })
    }
}