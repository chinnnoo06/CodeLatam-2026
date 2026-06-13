"use client"

import { startTransition, useActionState, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { PinInput, PinInputField } from '@chakra-ui/pin-input'
import { confirmAccount } from '@/actions/auth/confirm-account.action'
import { useRouter } from '@/lib/I18n/navigation'

export const ConfirmAccountForm = () => {
  const router = useRouter()
  const [isComplete, setIsComplete] = useState(false)
  const [token, setToken] = useState("")

  const confirmAccountWithToken = confirmAccount.bind(null, token)

  const [state, dispatch] = useActionState(confirmAccountWithToken, {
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
      toast.success(state.success, {
        onClose: () => router.push('/'),
        onClick: () => router.push('/'),
        className: "toast-success"
      })
    }

    if (state.error) {
      toast.error(state.error)
    }
  }, [state, router])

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
            <div className="flex flex-nowrap justify-center gap-1 sm:gap-1.5 md:gap-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <PinInputField
                  key={i}
                  className="
                    w-9 
                    sm:w-10 
                    md:w-11 
                    lg:w-12.5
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
  )
}