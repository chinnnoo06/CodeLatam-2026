import { WorkExperienceForm as TWorkExperienceForm, WorkExperienceFormSchema } from '@/schemas/candidate/workExperience/workExperience.form.schema'
import { primaryButton, secondaryButton } from '@/utils/styles/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { updateWorkExperience } from '@/actions/candidate/update-work-experience.action'
import { formatDate } from '@/utils/format'
import { WorkExperienceForm } from './WorkExperienceForm'
import { WorkExperience } from '@/schemas/candidate/workExperience/workExperience.schema'
import { useFormStatus } from '@/hooks/form/useFormStatus'

type UpdateWorkExpenseProps = {
    onClose: () => void,
    workExperience: WorkExperience
}

export const UpdateWorkExperience = ({ onClose, workExperience }: UpdateWorkExpenseProps) => {
    const router = useRouter()

    const initialValues: TWorkExperienceForm = {
        companyName: workExperience.companyName,
        startDate: formatDate(workExperience.startDate),
        endDate: workExperience.endDate ? formatDate(workExperience.endDate) : '',
    }

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(WorkExperienceFormSchema),
        defaultValues: initialValues,
        shouldUnregister: true
    })

    const { loading, startLoading, stopLoading } = useFormStatus()

    const updateWorkExperienceWithId = updateWorkExperience.bind(null, workExperience.id)

    const onSubmit = async (data: TWorkExperienceForm) => {
        startLoading()
        const res = await updateWorkExperienceWithId(data)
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
                        {loading ? 'Cargando...' : 'Actualizar Experiencia'}
                    </button>
                </div>

            </form>
        </div>

    )
}
