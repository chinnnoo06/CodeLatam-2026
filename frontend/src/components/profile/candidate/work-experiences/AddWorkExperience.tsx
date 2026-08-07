import { WorkExperienceFormSchema } from '@/schemas/user/candidate/workExperience/workExperience.form.schema'
import { primaryButton, secondaryButton } from '@/utils/styles/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { WorkExperienceForm } from './WorkExperienceForm'
import { useWorkExperience } from '@/hooks/user/candidate/useWorkExperiences'
import { useEffect } from 'react'

export const AddWorkExperience = ({ onClose }: { onClose: () => void }) => {

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(WorkExperienceFormSchema),
        shouldUnregister: true
    })

    const { addWorkExperience } = useWorkExperience()

    useEffect(() => {
        if (addWorkExperience.error) toast.error(addWorkExperience.error)
    }, [addWorkExperience.error])

    useEffect(() => {
        if (addWorkExperience.success) {
            toast.success(addWorkExperience.success, { className: "toast-success" })
            onClose()
        }
    }, [addWorkExperience.success, onClose])

    return (
        <div className='p-5 rounded-lg border border-[#262626]/10 hover:border-[#262626]/20 transition-all'>
            <form onSubmit={handleSubmit(addWorkExperience.handleAddWorkExperience)} className="space-y-5">

                <WorkExperienceForm register={register} errors={errors} />

                <div className="flex flex-col smallMedium:flex-row gap-2 justify-center smallMedium:max-w-lg smallMedium:mx-auto">
                    <button className={`${secondaryButton} justify-center smallMedium:w-1/2`} type="button" disabled={addWorkExperience.loading} onClick={onClose}>
                        Cancelar
                    </button>
                    <button className={`${primaryButton} justify-center smallMedium:w-1/2`} type="submit" disabled={addWorkExperience.loading}>
                        {addWorkExperience.loading ? 'Cargando...' : 'Agregar Experiencia'}
                    </button>
                </div>

            </form>
        </div>
    )
}
