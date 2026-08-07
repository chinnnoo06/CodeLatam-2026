"use client"

import { forgotPassword } from "@/actions/auth/forgot-password.action"
import { useFormStatus } from "@/hooks/form/useFormStatus"
import { Link } from "@/lib/I18n/navigation"
import { EmailForm, EmailFormSchema } from "@/schemas/common/common.schema"
import { primaryButton } from "@/utils/styles/button"
import { input, label } from "@/utils/styles/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

export const ForgotPasswordForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(EmailFormSchema)
    })

    const { loading, startLoading, stopLoading } = useFormStatus()

    const onSubmit = async (data: EmailForm) => {
        startLoading()
        const res = await forgotPassword(data)
        stopLoading()

        if (res.error) toast.error(res.error)

        if (res.success) toast.success(res.success, { className: "toast-success" })
    }

    return (
        <div className="flex flex-col">
            <form className='space-y-5' noValidate onSubmit={handleSubmit(onSubmit)}>
                <div className="form-group">
                    <label htmlFor="email" className={label}>
                        Correo Electrónico <span className="font-light text-red-500 text-xs lg:text-sm">*</span>
                    </label>
                    <input type="email" id="email" {...register("email")} placeholder="correo@ejemplo.com" maxLength={100} className={input} />
                    {errors.email && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.email.message}</p>}
                </div>

                <div className='flex justify-center'>
                    <button className={primaryButton} type="submit" disabled={loading}>
                        {loading ? 'Cargando...' : 'Enviar Correo'}
                    </button>
                </div>
            </form>

            <div className="text-center mt-8">
                <p className="text-sm lg:text-base text-[#262626]">¿Ya tienes una cuenta? <span className="font-medium hover:text-[#F2A922] transition"><Link href="/login">Inicia Sesión</Link></span></p>
            </div>
        </div>
    )
}
