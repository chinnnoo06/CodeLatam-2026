import { primaryButton, secondaryButton } from '@/utils/styles/button'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { zodResolver } from '@hookform/resolvers/zod'
import { ExperienceProjectForm } from './ExperienceProjectForm'
import { WorkExperience } from '@/schemas/user/candidate/workExperience/workExperience.schema'
import { ExperienceProjectFormSchema } from '@/schemas/user/candidate/workExperience/workExperience.form.schema'
import { useExperienceProject } from '@/hooks/user/candidate/useExperienceProject'

type AddExperienceProjectProps = {
  onClose: () => void,
  workExperienceId: WorkExperience['id']
}

export const AddExperienceProject = ({ onClose, workExperienceId }: AddExperienceProjectProps) => {

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(ExperienceProjectFormSchema),
    shouldUnregister: true
  })

  const { addExperienceProject } = useExperienceProject()

  useEffect(() => {
    if (addExperienceProject.error) toast.error(addExperienceProject.error)
  }, [addExperienceProject.error])

  useEffect(() => {
    if (addExperienceProject.success) {
      toast.success(addExperienceProject.success, { className: "toast-success" })
      onClose()
    }
  }, [addExperienceProject.success, onClose])

  return (
    <form onSubmit={handleSubmit((data) => addExperienceProject.handleAddExperienceProject(workExperienceId, data))} className="space-y-5">

      <ExperienceProjectForm register={register} errors={errors} />

      <div className="flex flex-col smallMedium:flex-row gap-2 justify-center smallMedium:max-w-lg smallMedium:mx-auto">
        <button className={`${secondaryButton} justify-center smallMedium:w-1/2`} type="button" disabled={addExperienceProject.loading} onClick={onClose}>
          Cancelar
        </button>
        <button className={`${primaryButton} justify-center smallMedium:w-1/2`} type="submit" disabled={addExperienceProject.loading}>
          {addExperienceProject.loading ? 'Cargando...' : 'Agregar Proyecto'}
        </button>
      </div>

    </form>
  )

}
