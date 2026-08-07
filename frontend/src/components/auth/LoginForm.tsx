"use client"

import { login } from "@/actions/auth/login.action"
import { useFormStatus } from "@/hooks/form/useFormStatus"
import { usePasswordVisibility } from "@/hooks/form/usePasswordVisibility"
import { LoginForm as TLoginForm, LoginFormSchema } from "@/schemas/auth/login/login.schemas"
import { primaryButton } from "@/utils/styles/button"
import { input, label } from "@/utils/styles/form"
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "@/lib/I18n/navigation"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

export const LoginForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(LoginFormSchema)
    })

    const { loading, startLoading, stopLoading } = useFormStatus()
    const { showPassword, handlePasswordVisibility, inputTypePassword } = usePasswordVisibility()

    const onSubmit = async (data: TLoginForm) => {
        startLoading()
        const res = await login(data)
        stopLoading()

        if (res.error) toast.error(res.error)
    }

    return (
        <div className="flex flex-col ">
            <form className='space-y-5' noValidate onSubmit={handleSubmit(onSubmit)}>
                <div className="space-y-5">
                    <div className="form-group">
                        <label htmlFor="email" className={label}> Correo Electrónico <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                        <input type="email" id="email" {...register("email")} placeholder="correo@ejemplo.com" className={input}/>
                        {errors.email && <p className="text-red-500 text-xs lg:text-sm  mt-1">{errors.email.message}</p>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className={label}>
                            Contraseña <span className="font-light text-red-500 text-xs lg:text-sm">*</span>
                        </label>
                        <div className="relative">
                            <div className="relative">
                                <input type={inputTypePassword} id="password" {...register("password")} placeholder="Ingrese su contraseña" className={input} />
                                <span className="absolute top-1/2 right-3 -translate-1/2 text-[#001F3F] hover:text-[#001F3F]/80" onClick={handlePasswordVisibility}>
                                    {showPassword ? (
                                        <EyeSlashIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                                    ) : (
                                        <EyeIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                                    )}
                                </span>
                            </div>

                        </div>

                        <div className="flex justify-between mt-1 transition cursor-pointer">
                            {errors.password && <p className="text-red-500 text-xs lg:text-sm">{errors.password.message}</p>}
                            <Link href="/forgot-password" className="font-medium  text-[#262626] hover:text-[#F2A922] transition text-sm lg:text-base">¿Olvidaste tu contraseña?</Link>
                        </div>
                    </div>
                </div>

                <div className='flex justify-center'>
                    <button className={primaryButton} type="submit" disabled={loading}>
                        {loading ? 'Cargando...' : 'Iniciar Sesión'}
                    </button>
                </div>
            </form>

            <div className="text-center mt-5">
                <p className="text-sm lg:text-base text-[#262626]">¿No tienes una cuenta aún? <span className="font-medium  hover:text-[#F2A922] transition"><Link href="/register/candidate">Crea una cuenta</Link></span></p>
            </div>
        </div>
    )
}
