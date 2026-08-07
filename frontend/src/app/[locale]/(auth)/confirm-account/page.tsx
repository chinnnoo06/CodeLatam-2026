import { ConfirmAccountForm } from '@/components/auth/confirm-account/ConfirmAccountForm';

export default function ConfirmAccountPage() {
    return (
        <div className='flex justify-center items-center max-w-4xl mx-auto'>
            <div className='flex flex-col w-full'>
                <div className="flex flex-col gap-2 text-center mb-5">
                    <h2 className="text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] relative inline-block">
                        Ingresa el token
                    </h2>

                    <p className="text-sm lg:text-base text-[#262626]/75">
                        Escribe el código que enviamos a tu correo para confirmar tu cuenta.
                    </p>
                </div>
                <ConfirmAccountForm />
            </div>
        </div>
    );
}