import { ConfirmAccountForm } from '@/components/auth/confirm-account/ConfirmAccountForm';

export default function ConfirmAccountPage() {
    return (
        <div className='flex justify-center items-center max-w-4xl mx-auto'>
            <div className='flex flex-col w-full'>
                <div className='text-center'>
                    <h2 className='text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] mb-6 relative inline-block'>
                        Ingresa el token
                    </h2>
                </div>
                <ConfirmAccountForm />
            </div>
        </div>
    );
}