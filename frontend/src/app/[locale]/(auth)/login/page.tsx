import { LoginForm } from '@/components/auth/LoginForm'

export default function page() {
    return (
        <div className="max-w-4xl mx-auto py-12">
            <div className='flex flex-col w-full'>
                <div className="flex flex-col gap-2 text-center mb-6">
                    <h2 className="text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] relative inline-block">
                        Iniciar Sesión
                    </h2>

                    <p className="text-sm lg:text-base text-[#262626]/75">
                        Accede a tu cuenta para continuar tu camino como developer.
                    </p>
                </div>

                <LoginForm />
            </div>
        </div>
    )
}
