import { primaryButton, secondaryButton } from "@/utils/styles/button"
import { ExperienceProjectForm } from "./ExperienceProjectForm"
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { ExperienceProjectForm as TExperienceProjectForm, ExperienceProjectFormSchema } from '@/schemas/candidate/workExperience/workExperience.form.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { ExperienceProject, WorkExperience } from "@/schemas/candidate/workExperience/workExperience.schema"
import { updateExperienceProject } from "@/actions/candidate/update-experience-project.action"

type UpdateExperienceProjectProps = {
  onClose: () => void,
  workExperienceId: WorkExperience['id'],
  experienceProject: ExperienceProject
}

export const UpdateExperienceProject = ({ onClose, workExperienceId, experienceProject }: UpdateExperienceProjectProps) => {
  const router = useRouter()

  const initialValues: TExperienceProjectForm = {
    title: experienceProject.title,
    description: experienceProject.description
  }

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(ExperienceProjectFormSchema),
    defaultValues: initialValues,
    shouldUnregister: true
  })

  const { loading, startLoading, stopLoading } = useFormStatus()

  const updateExperienceProjectWithIds = updateExperienceProject.bind(null, workExperienceId, experienceProject.id)

  const onSubmit = async (data: TExperienceProjectForm) => {
    startLoading()
    const res = await updateExperienceProjectWithIds(data)
    stopLoading()

    if (res.error) toast.error(res.error)

    if (res.success) {
      toast.success(res.success, { className: "toast-success" })
      router.refresh()
      onClose()
    }
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

      <ExperienceProjectForm register={register} errors={errors} />

      <div className="flex flex-col smallMedium:flex-row gap-2 justify-center smallMedium:max-w-lg smallMedium:mx-auto">
        <button className={`${secondaryButton} justify-center smallMedium:w-1/2`} type="button" disabled={loading} onClick={onClose}>
          Cancelar
        </button>
        <button className={`${primaryButton} justify-center smallMedium:w-1/2`} type="submit" disabled={loading}>
          {loading ? 'Cargando...' : 'Actualizar Proyecto'}
        </button>
      </div>

    </form>
  )
}
