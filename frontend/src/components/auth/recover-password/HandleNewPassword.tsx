"use client"

import { useState } from "react"
import { ValideRecoverPasswordToken } from "./ValideRecoverPasswordToken"
import { RecoverPasswordForm } from "./RecoverPasswordForm"

export const HandleNewPassword = () => {
    const [isValidToken, setIsValidToken] = useState(false)
    const [token, setToken] = useState('')

    return (
        <div className='flex justify-center items-center max-w-4xl mx-auto'>
            <div className='flex flex-col w-full'>
                <div className="flex flex-col gap-2 text-center mb-5">
                    <h2 className="text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] relative inline-block">
                        {isValidToken ? 'Restablece tu Contraseña' : 'Ingresa el Token'}
                    </h2>

                    <p className="text-sm lg:text-base text-[#262626]/75">
                        {isValidToken
                            ? 'Elige una nueva contraseña segura para volver a acceder a tu cuenta.'
                            : 'Escribe el código que enviamos a tu correo para continuar.'}
                    </p>
                </div>

                {isValidToken ? (
                    <RecoverPasswordForm token={token} />
                ) : (
                    <ValideRecoverPasswordToken
                        setIsValidToken={setIsValidToken}
                        token={token}
                        setToken={setToken} />
                )}
            </div>
        </div>
    )
}
