import { primaryButton, secondaryButton } from "@/utils/styles/button"
import { ExperienceProjectForm } from "./ExperienceProjectForm"
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { ExperienceProjectForm as TExperienceProjectForm, ExperienceProjectFormSchema } from '@/schemas/user/candidate/workExperience/workExperience.form.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { ExperienceProject, WorkExperience } from "@/schemas/user/candidate/workExperience/workExperience.schema"
import { useExperienceProject } from "@/hooks/user/candidate/useExperienceProject"

type UpdateExperienceProjectProps = {
  onClose: () => void,
  workExperienceId: WorkExperience['id'],
  experienceProject: ExperienceProject
}

export const UpdateExperienceProject = ({ onClose, workExperienceId, experienceProject }: UpdateExperienceProjectProps) => {

  const initialValues: TExperienceProjectForm = {
    title: experienceProject.title,
    description: experienceProject.description
  }

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(ExperienceProjectFormSchema),
    defaultValues: initialValues,
    shouldUnregister: true
  })

  const { updateExperienceProject } = useExperienceProject()

  useEffect(() => {
    if (updateExperienceProject.error) toast.error(updateExperienceProject.error)
  }, [updateExperienceProject.error])

  useEffect(() => {
    if (updateExperienceProject.success) {
      toast.success(updateExperienceProject.success, { className: "toast-success" })
      onClose()
    }
  }, [updateExperienceProject.success, onClose])

  return (
    <form onSubmit={handleSubmit((data) => updateExperienceProject.handleUpdateExperienceProject(workExperienceId, experienceProject.id, data))} className="space-y-5">

      <ExperienceProjectForm register={register} errors={errors} />

      <div className="flex flex-col smallMedium:flex-row gap-2 justify-center smallMedium:max-w-lg smallMedium:mx-auto">
        <button className={`${secondaryButton} justify-center smallMedium:w-1/2`} type="button" disabled={updateExperienceProject.loading} onClick={onClose}>
          Cancelar
        </button>
        <button className={`${primaryButton} justify-center smallMedium:w-1/2`} type="submit" disabled={updateExperienceProject.loading}>
          {updateExperienceProject.loading ? 'Cargando...' : 'Actualizar Proyecto'}
        </button>
      </div>

    </form>
  )
}
