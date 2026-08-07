import { Dispatch, SetStateAction, startTransition, useActionState, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { PinInput, PinInputField } from '@chakra-ui/pin-input'
import { validateRecoverPasswordToken } from '@/actions/auth/validate-recover-password-token'

type ValidateTokenFormProps = {
  setIsValidToken: Dispatch<SetStateAction<boolean>>
  token: string
  setToken: Dispatch<SetStateAction<string>>
}

export const ValideRecoverPasswordToken = ({ setIsValidToken, token, setToken }: ValidateTokenFormProps) => {
  const [isComplete, setIsComplete] = useState(false)

  const validateRecoverPasswordTokentWithToken = validateRecoverPasswordToken.bind(null, token)

  const [state, dispatch] = useActionState(validateRecoverPasswordTokentWithToken, {
    error: '',
    success: ''
  })

  useEffect(() => {
    if (isComplete) {
      startTransition(() => {
        dispatch()
      })
    }
  }, [isComplete, dispatch])

  useEffect(() => {
    if (state.success) {
      setIsValidToken(true)
      toast.success(state.success, {
        className: "toast-success"
      })
    }

    if (state.error) {
      toast.error(state.error)
    }
  }, [state])

  const handleChange = (token: string) => {
    setIsComplete(false)
    setToken(token)
  }

  const handleComplete = () => {
    setIsComplete(true)
  }

  return (
    <div className=" flex items-center justify-center w-full">
      <div className="w-full max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto">
        <div className="flex justify-center w-full overflow-x-auto">
          <PinInput
            type="alphanumeric"
            value={token}
            onChange={handleChange}
            onComplete={handleComplete}
          >
            <div className="flex flex-nowrap justify-center gap-1 lg:gap-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <PinInputField
                  key={i}
                  className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 text-center rounded-lg
                    bg-white border border-[#262626]/25 text-xs lg:text-sm hover:border-[#F2A922]/80
                    focus:outline-none focus:border-[#F2A922] focus:bg-white
                    transition-all duration-300 font-medium "
                />
              ))}
            </div>
          </PinInput>
        </div>
      </div>
    </div>
  )
}
