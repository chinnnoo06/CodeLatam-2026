import { SendVerification } from '@/components/auth/confirm-account/SendVerification';
import { ScrollToTop } from '@/components/ui/ScrollToTop';

export default function SendVerificationPage() {
  return (
    <>
      <ScrollToTop />
      <div className='flex justify-center items-center max-w-4xl mx-auto'>
        <div className='flex flex-col w-full'>
          <div className="flex flex-col gap-2 text-center mb-5">
            <h2 className="text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] relative inline-block">
              Verificar Cuenta
            </h2>

            <p className="text-sm lg:text-base text-[#262626]/75">
              Confirma tu correo electrónico para empezar a usar tu cuenta.
            </p>
          </div>
          <SendVerification />
        </div>
      </div>
    </>

  );
}