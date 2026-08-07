import { WorkExperienceForm as TWorkExperienceForm, WorkExperienceFormSchema } from '@/schemas/user/candidate/workExperience/workExperience.form.schema'
import { primaryButton, secondaryButton } from '@/utils/styles/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { formatDate } from '@/utils/format'
import { WorkExperienceForm } from './WorkExperienceForm'
import { WorkExperience } from '@/schemas/user/candidate/workExperience/workExperience.schema'
import { useWorkExperience } from '@/hooks/user/candidate/useWorkExperiences'

type UpdateWorkExpenseProps = {
    onClose: () => void,
    workExperience: WorkExperience
}

export const UpdateWorkExperience = ({ onClose, workExperience }: UpdateWorkExpenseProps) => {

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

    const { updateWorkExperience } = useWorkExperience()

    useEffect(() => {
        if (updateWorkExperience.error) toast.error(updateWorkExperience.error)
    }, [updateWorkExperience.error])

    useEffect(() => {
        if (updateWorkExperience.success) {
            toast.success(updateWorkExperience.success, { className: "toast-success" })
            onClose()
        }
    }, [updateWorkExperience.success, onClose])

    return (
        <div className='p-5 rounded-lg border border-[#262626]/10 hover:border-[#262626]/20 transition-all'>
            <form onSubmit={handleSubmit((data) => updateWorkExperience.handleUpdateWorkExperience(workExperience.id, data))} className="space-y-5">

                <WorkExperienceForm register={register} errors={errors} />

                <div className="flex flex-col smallMedium:flex-row gap-2 justify-center smallMedium:max-w-lg smallMedium:mx-auto">
                    <button className={`${secondaryButton} justify-center smallMedium:w-1/2`} type="button" disabled={updateWorkExperience.loading} onClick={onClose}>
                        Cancelar
                    </button>
                    <button className={`${primaryButton} justify-center smallMedium:w-1/2`} type="submit" disabled={updateWorkExperience.loading}>
                        {updateWorkExperience.loading ? 'Cargando...' : 'Actualizar Experiencia'}
                    </button>
                </div>

            </form>
        </div>
    )
}
