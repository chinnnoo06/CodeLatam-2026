import { updateEmail } from '@/actions/user/update-email.action'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { EmailForm, EmailFormSchema } from '@/schemas/common/common.schema'
import { primaryButton } from '@/utils/styles/button'
import { input, label } from '@/utils/styles/form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Dispatch, SetStateAction, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

type UpdateEmailFormProps = {
  email: string,
  setShowTokenForm: Dispatch<SetStateAction<boolean>>
}

export const UpdateEmailForm = ({ email, setShowTokenForm }: UpdateEmailFormProps) => {

  const initialValues: EmailForm = {
    email
  }

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(EmailFormSchema),
    defaultValues: initialValues,
  })

  useEffect(() => {
    reset({ email })
  }, [email, reset])

  const { loading, startLoading, stopLoading } = useFormStatus()

  const onSubmit = async (data: EmailForm) => {
    startLoading()
    const res = await updateEmail(data)
    stopLoading()

    if (res.error) toast.error(res.error)

    if (res.success) {
      toast.success(res.success, { className: "toast-success" })
      setShowTokenForm(true)
    }
  }

  return (
    <form className='space-y-5' noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <label htmlFor="email" className={label}>Correo Electrónico <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input type="email" id="email" {...register("email")} placeholder="correo@ejemplo.com" maxLength={100} className={input} />
        {errors.email && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.email.message}</p>}
      </div>

      <div className='flex justify-center'>
        <button className={primaryButton} type="submit" disabled={loading} >
          {loading ? 'Cargando...' : 'Actualizar'}
        </button>
      </div>
    </form>
  )
}
