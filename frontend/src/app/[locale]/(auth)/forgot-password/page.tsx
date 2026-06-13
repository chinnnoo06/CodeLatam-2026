import { ForgotPasswordForm } from "@/components/auth/recover-password/ForgotPasswordForm";

export default function ForgotPasswordPage() {
    return (
        <div className='flex justify-center items-center max-w-4xl mx-auto'>
            <div className='flex flex-col w-full'>
                <div className='text-center'>
                    <h2 className='text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] mb-6 relative inline-block'>
                        ¿Olvidaste tu contraseña?
                    </h2>
                </div>
                <ForgotPasswordForm />
            </div>
        </div>
    )
}
