import { ForgotPasswordForm } from "@/components/auth/recover-password/ForgotPasswordForm";

export default function ForgotPasswordPage() {
    return (
        <div className='flex justify-center items-center max-w-4xl mx-auto'>
            <div className='flex flex-col w-full'>
                <div className="flex flex-col gap-2 text-center mb-5">
                    <h2 className="text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] relative inline-block">
                        ¿Olvidaste tu contraseña?
                    </h2>

                    <p className="text-sm lg:text-base text-[#262626]/75">
                        Ingresa tu correo electrónico y te enviaremos un token para restablecerla.
                    </p>
                </div>
                <ForgotPasswordForm />
            </div>
        </div>
    )
}
