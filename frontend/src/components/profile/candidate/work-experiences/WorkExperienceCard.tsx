import { deleteWorkExperience } from '@/actions/candidate/delete-work-experience.action'
import { ConfirmationModal } from '@/components/ui/ConfirmationModal'
import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { BriefcaseIcon, CalendarIcon, PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { ExperienceProjectsCard } from './ExperienceProjectsCard'
import { AddExperienceProject } from './AddExperienceProject'
import { UpdateExperienceProject } from './UpdateExperienceProject'
import { deleteButton, editButton } from '@/utils/styles/button'
import { ExperienceProject, WorkExperience } from '@/schemas/candidate/workExperience/workExperience.schema'

type WorkExperienceCardProps = {
    isOwner?: boolean
    workExperience: WorkExperience,
    onEdit: () => void
}

export const WorkExperienceCard = ({ workExperience, onEdit, isOwner = false }: WorkExperienceCardProps) => {
    const router = useRouter()
    const [addProject, setAddProject] = useState(false)
    const [editProject, setEditProject] = useState<ExperienceProject | null>(null)

    const { loading, startLoading, stopLoading } = useFormStatus()

    const deleteWorkExperienceWithId = deleteWorkExperience.bind(null, workExperience.id)

    const handleDelete = async () => {
        startLoading()
        const res = await deleteWorkExperienceWithId()
        stopLoading()

        if (res.error) toast.error(res.error)

        if (res.success) {
            toast.success(res.success, { className: "toast-success" })
            router.refresh()
        }
    }

    return (
        <div className="p-4 rounded-lg border border-[#262626]/25 hover:border-[#262626]/30 transition-all">
            <div className="flex flex-wrap justify-between items-start gap-4 ">
                <div className="flex items-center gap-4">
                    <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5">
                        <BriefcaseIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                    </div>
                    <div>
                        <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">
                            Empresa
                        </p>

                        <p className="text-sm lg:text-base font-medium">
                            {workExperience.companyName.length > 20
                                ? workExperience.companyName.slice(0, 20) + "..."
                                : workExperience.companyName}
                        </p>
                    </div>
                </div>

                {isOwner && (
                    <div className="flex gap-1 shrink-0">
                        <button className={`${editButton} p-1.5`} onClick={onEdit}>
                            <PencilIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        </button>
                        <ModalTrigger
                            renderTrigger={(onOpen) => (
                                <button className={`${deleteButton} p-1.5`} onClick={onOpen}>
                                    <TrashIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                                </button>
                            )}
                        >
                            {(onClose) => (
                                <ConfirmationModal
                                    title="¿Eliminar experiencia laboral?"
                                    description="Esta acción eliminará permanentemente esta experiencia de tu perfil. No podrás recuperarla."
                                    onClose={onClose}
                                    onConfirm={() => {
                                        handleDelete()
                                        onClose()
                                    }}
                                    loading={loading}
                                />
                            )}
                        </ModalTrigger>
                    </div>
                )}

            </div>

            <div className="border-t border-[#262626]/25 my-5"></div>

            <div className='space-y-5'>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                        <CalendarIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        <span className="text-xs lg:text-sm">
                            {new Date(workExperience.startDate).toLocaleDateString('es-ES')}
                        </span>
                    </div>
                    <span className="text-xs lg:text-sm">—</span>
                    <div className="flex items-center gap-1.5">
                        <CalendarIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        <span className="text-xs lg:text-sm">
                            {workExperience.endDate
                                ? new Date(workExperience.endDate).toLocaleDateString('es-ES')
                                : 'Actualidad'}
                        </span>
                    </div>
                </div>

                {!addProject && !editProject ? <ExperienceProjectsCard
                    isOwner={isOwner}
                    workExperience={workExperience}
                    onEdit={(project) => setEditProject(project)}
                /> : (
                    addProject ? (
                        <AddExperienceProject onClose={() => setAddProject(false)} workExperienceId={workExperience.id} />
                    ) : (
                        <UpdateExperienceProject
                            onClose={() => setEditProject(null)}
                            workExperienceId={workExperience.id}
                            experienceProject={editProject!}
                        />
                    )
                )}

            </div>

            {/* Botón agregar proyecto */}
            {isOwner && !addProject && !editProject && (
                <div className="mt-4">
                    <button
                        onClick={() => setAddProject(true)}
                        className="flex items-center gap-2 py-1.5 px-5 text-xs lg:text-sm font-medium rounded-lg border border-dashed border-[#262626]/50 hover:border-[#262626]/75 hover:bg-[#262626]/5 transition-all  cursor-pointer">
                        <PlusIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        <span className=" uppercase tracking-wider">
                            Agregar proyecto
                        </span>
                    </button>
                </div>
            )}

        </div>
    )
}