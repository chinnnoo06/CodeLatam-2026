"use client"

import { forwardVerificationEmail } from "@/actions/auth/forward-verification-email.action";
import { useResendTimer } from "@/hooks/common/useResendTimer";
import { formatSecondsDuration } from "@/utils/format";
import { primaryButton } from "@/utils/styles/button";
import { useRouter } from "@/lib/I18n/navigation";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";

export const SendVerification = () => {
  const searchParams = useSearchParams()
  const router = useRouter()

  const emailToVerify = searchParams.get("email")!

  const handleForwardEmail = async () => {
    const res = await forwardVerificationEmail(emailToVerify)

    if (res.error) {
      toast.error(res.error)
      return
    }

    toast.success(res.success, { className: 'toast-success' })
  }

  useEffect(() => {
    if (!emailToVerify) {
      router.replace("/auth/login")
    }
  }, [emailToVerify, router])

  const { remainingTime, canForward, inProcess, manejarReenvio } = useResendTimer({ seconds: 30, onResend: handleForwardEmail });

  return (
    <div className="flex flex-col text-center space-y-8 mb-8 text-xl ">
      <h4 className="font-semibold text-xl lg:text-2xl">¡Gracias por registrarte!</h4>
      <p className="font-normal">
        Hemos enviado un enlace de verificación a tu correo electrónico:
      </p>
      <p className="font-semibold">{emailToVerify}</p>
      <p>
        Por favor, revisa tu bandeja de entrada y sigue las instrucciones para
        verificar tu cuenta.
      </p>
      <p>
        Tiempo restante para verificar: <strong>{formatSecondsDuration(remainingTime)}</strong>
      </p>

      <div className="max-w-1/2 mx-auto">
        {canForward ? (
          <button
            className={primaryButton}
            onClick={manejarReenvio}
            disabled={inProcess}
          >
            {inProcess ? 'Reenviando...' : 'Reenviar Enlace'}
          </button>
        ) : (
          <p className="font-semibold">
            Puedes reenviar el enlace una vez que expire el tiempo.
          </p>
        )}
      </div>
    </div>
  )
}
