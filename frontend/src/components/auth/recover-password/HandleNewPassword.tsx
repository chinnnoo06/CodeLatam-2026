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
                <div className='text-center'>
                    <h2 className='text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] mb-6 relative inline-block'>
                        {isValidToken ? 'Restablece tu Contraseña' : 'Ingresa el Token'}
                    </h2>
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
