import { SendVerification } from '@/components/auth/confirm-account/SendVerification';
import { ScrollToTop } from '@/components/ui/ScrollToTop';

export default function SendVerificationPage() {
  return (
    <>
      <ScrollToTop />
      <div className='flex justify-center items-center max-w-4xl mx-auto'>
        <div className='flex flex-col w-full'>
          <div className='text-center'>
            <h2 className='text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] mb-6 relative inline-block'>
              Verificar Cuenta
            </h2>
          </div>
          <SendVerification />
        </div>
      </div>
    </>

  );
}