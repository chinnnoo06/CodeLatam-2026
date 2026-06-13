import { toast } from 'react-toastify'
import { PinInput, PinInputField } from '@chakra-ui/pin-input'
import { useRouter } from 'next/navigation'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { label } from '@/utils/styles/form'
import { primaryButton } from '@/utils/styles/button'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { verificationUpdateEmail } from '@/actions/user/verification-update-email.action'

type UpdateEmailConfiirmationFormProps = {
  setShowTokenForm: Dispatch<SetStateAction<boolean>>
}

export const UpdateEmailConfiirmationForm = ({ setShowTokenForm }: UpdateEmailConfiirmationFormProps) => {
  const router = useRouter()
  const [isComplete, setIsComplete] = useState(false)
  const [token, setToken] = useState("")
  const { loading, startLoading, stopLoading } = useFormStatus()

  const onSubmit = async (token: string) => {
    startLoading()
    const res = await verificationUpdateEmail({
      error: "",
    }, token)
    stopLoading()

    if (res.error) toast.error(res.error)

    if (res.success) {
      toast.success(res.success, { className: "toast-success" })
      router.refresh()
      setShowTokenForm(false)
    }
  }

  useEffect(() => {
    if (isComplete) {
      onSubmit(token)
    }
  }, [isComplete])

  const handleChange = (token: string) => {
    setIsComplete(false)
    setToken(token)
  }

  const handleComplete = () => {
    setIsComplete(true)
  }

  return (
    <div className='space-y-5'>
      <div className=" flex flex-col items-center justify-center w-full">
        <label htmlFor="email" className={label}>Ingresa el Token</label>
        <div className="w-full max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto">
          <div className="flex justify-center w-full overflow-x-auto">
            <PinInput
              type="alphanumeric"
              value={token}
              onChange={handleChange}
              onComplete={handleComplete}
            >
              <div className="flex flex-nowrap justify-center gap-1 sm:gap-1.5 md:gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <PinInputField
                    key={i}
                    className="
                    w-9 
                    sm:w-10 
                    md:w-11 
                    lg:w-9
                    aspect-square
                    text-center
                    rounded-lg
                    bg-white
                    border-2 border-[#262626]/20
                    focus:outline-none focus:ring-2 focus:ring-[#0B1C26]/30
                    focus:border-[#262626]
                    transition-all duration-200
                    text-xs sm:text-sm lg:text-base
                    font-medium
                    hover:border-[#262626]/50
                    hover:scale-[1.02]
                    shadow-sm
                  "
                  />
                ))}
              </div>
            </PinInput>
          </div>
        </div>
      </div>

      <div className='flex justify-center'>
        <button className={primaryButton} onClick={() => setShowTokenForm(false)} disabled={loading}>
          Cancelar
        </button>
      </div>
    </div>
  )
}
