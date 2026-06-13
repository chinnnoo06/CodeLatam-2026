"use client"

import { updatePassword } from '@/actions/user/update-password.action'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { usePasswordVisibility } from '@/hooks/form/usePasswordVisibility'
import { UpdatePasswordForm as TUpdatePasswordForm, UpdatePasswordFormSchema } from '@/schemas/auth/password.schema'
import { primaryButton } from '@/utils/styles/button'
import { input, label } from '@/utils/styles/form'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

export const UpdatePasswordForm = () => {
  const { showPassword, showConfirmPassword, showOldPassword, handlePasswordVisibility, handleConfirmPasswordVisibility, handleOldPasswordVisibility, inputTypePassword, inputTypeConfirmPassword, inputTypeOldPassword } = usePasswordVisibility()

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(UpdatePasswordFormSchema)
  })

  const { loading, startLoading, stopLoading } = useFormStatus()

  const onSubmit = async (data: TUpdatePasswordForm) => {
    startLoading()
    const res = await updatePassword(data)
    stopLoading()

    if (res.error) toast.error(res.error)

    if (res.success) {
      toast.success(res.success, {
        className: "toast-success"
      })
    }
  }

  return (
    <>
      <form className='space-y-5' noValidate onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-5">

          <div className="form-group">
            <label htmlFor="actualPassword" className={label}>
              Actual Contraseña <span className="font-light text-red-500 text-xs lg:text-sm">*</span>
            </label>
            <div className="relative">
              <div className="relative">
                <input type={inputTypeOldPassword} id="actualPassword" placeholder="Ingrese su actual contraseña" {...register("actualPassword")} className={input}/>
                <span className="absolute top-1/2 right-3 -translate-1/2 text-[#001F3F] hover:text-[#001F3F]/80" onClick={handleOldPasswordVisibility}>
                  {showOldPassword ? (
                    <EyeSlashIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                  ) : (
                    <EyeIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                  )}
                </span>
                {errors.actualPassword && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.actualPassword.message}</p>}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="newPassword" className={label}>
              Nueva Contraseña <span className="font-light text-red-500 text-xs lg:text-sm">*</span>
            </label>
            <div className="relative">
              <div className="relative">
                <input type={inputTypePassword} id="newPassword" placeholder="Ingrese su nueva contraseña" maxLength={100} {...register("newPassword")} className={input}/>
                <span className="absolute top-1/2 right-3 -translate-1/2 text-[#001F3F] hover:text-[#001F3F]/80" onClick={handlePasswordVisibility}>
                  {showPassword ? (
                    <EyeSlashIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                  ) : (
                    <EyeIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                  )}
                </span>
                {errors.newPassword && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.newPassword.message}</p>}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirmNewPassword" className={label}>
              Confirmar Nueva Contraseña <span className="font-light text-red-500 text-xs lg:text-sm">*</span>
            </label>
            <div className="relative">
              <div className="relative">
                <input type={inputTypeConfirmPassword} id="confirmNewPassword" placeholder="Confirme su nueva contraseña" maxLength={100} {...register("confirmNewPassword")} className={input}/>
                <span className="absolute top-1/2 right-3 -translate-1/2 text-[#001F3F] hover:text-[#001F3F]/80" onClick={handleConfirmPasswordVisibility}>
                  {showConfirmPassword ? (
                    <EyeSlashIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                  ) : (
                    <EyeIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                  )}
                </span>
                {errors.confirmNewPassword && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.confirmNewPassword.message}</p>}
              </div>
            </div>
          </div>
        </div>

        <div className='flex justify-center'>
          <button className={primaryButton} type="submit" disabled={loading}> 
            {loading ? 'Cargando...' : 'Actualizar'}
          </button>
        </div>
      </form>
    </>
  )
}
