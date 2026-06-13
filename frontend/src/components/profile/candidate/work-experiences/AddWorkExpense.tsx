import { addWorkExperience } from '@/actions/candidate/add-work-experience.action'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { WorkExperienceForm as TWorkExperienceForm, WorkExperienceFormSchema } from '@/schemas/candidate/workExperience/workExperience.form.schema'
import { primaryButton, secondaryButton } from '@/utils/styles/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { WorkExperienceForm } from './WorkExperienceForm'

export const AddWorkExperience = ({ onClose }: { onClose: () => void }) => {
    const router = useRouter()

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(WorkExperienceFormSchema),
        shouldUnregister: true
    })

    const { loading, startLoading, stopLoading } = useFormStatus()

    const onSubmit = async (data: TWorkExperienceForm) => {
        startLoading()
        const res = await addWorkExperience(data)
        stopLoading()

        if (res.error) toast.error(res.error)

        if (res.success) {
            toast.success(res.success, { className: "toast-success" })
            router.refresh()
            onClose()
        }
    }

    return (
        <div className='p-4 rounded-lg border border-[#262626]/10 hover:border-[#262626]/20 transition-all'>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                <WorkExperienceForm register={register} errors={errors} />

                <div className="flex flex-col smallMedium:flex-row gap-2 justify-center smallMedium:max-w-lg smallMedium:mx-auto">
                    <button className={`${secondaryButton} justify-center smallMedium:w-1/2`} type="button" disabled={loading} onClick={onClose}>
                        Cancelar
                    </button>
                    <button className={`${primaryButton} justify-center smallMedium:w-1/2`} type="submit" disabled={loading}>
                        {loading ? 'Cargando...' : 'Agregar Experiencia'}
                    </button>
                </div>

            </form>
        </div>
    )
}
