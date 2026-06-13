"use client"

import { updateUserName } from '@/actions/user/update-username.action'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { UserNameForm, UserNameFormSchema } from '@/schemas/common/common.schema'
import { primaryButton } from '@/utils/styles/button'
import { input, label } from '@/utils/styles/form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

type UpdateUserNameFormProps = {
    userName: string
}
export const UpdateUserNameForm = ({ userName }: UpdateUserNameFormProps) => {
    const router = useRouter()

    const initialValues: UserNameForm = {
        userName
    }

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(UserNameFormSchema),
        defaultValues: initialValues,
    })

    const { loading, startLoading, stopLoading } = useFormStatus()

    const onSubmit = async (data: UserNameForm) => {
        startLoading()
        const res = await updateUserName(data)
        stopLoading()

        if (res.error) toast.error(res.error)

        if (res.success) {
            toast.success(res.success, {
                className: "toast-success"
            })
            router.refresh()
        }
    }

    return (
        <>
            <form className='space-y-5' noValidate onSubmit={handleSubmit(onSubmit)}>

                <div className="form-group">
                    <label htmlFor="userName" className={label}>Nombre de Usuario <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <input type="text" id="userName" {...register("userName")} placeholder="Escribe tu nombre de usuario" maxLength={25} className={input} />
                    {errors.userName && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.userName.message}</p>}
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
