import { deleteExperienceProject } from '@/actions/candidate/delete-experience-project.action'
import { ConfirmationModal } from '@/components/ui/ConfirmationModal'
import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { ExperienceProject, WorkExperience } from '@/schemas/candidate/workExperience/workExperience.schema'
import { deleteButton, editButton } from '@/utils/styles/button'
import { ChevronDownIcon, ChevronUpIcon, FolderIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'react-toastify'

type ExperienceProjectCarddProps = {
    isOwner?: boolean
    workExperience: WorkExperience,
    onEdit: (project: ExperienceProject) => void
}

export const ExperienceProjectsCard = ({ workExperience, onEdit, isOwner = false }: ExperienceProjectCarddProps) => {
    const router = useRouter()
    const [visibleProjects, setVisibleProjects] = useState<{ [key: number]: number }>({})

    const { loading, startLoading, stopLoading } = useFormStatus()

    const getVisibleProjectsCount = (experienceId: number, totalProjects: number) => {
        return visibleProjects[experienceId] || 2
    }

    const showMoreProjects = (experienceId: number) => {
        setVisibleProjects(prev => ({
            ...prev,
            [experienceId]: (prev[experienceId] || 2) + 2
        }))
    }

    const showLessProjects = (experienceId: number) => {
        setVisibleProjects(prev => ({
            ...prev,
            [experienceId]: 2
        }))
    }

    const handleDelete = async (projectId: number) => {
        startLoading()

        const deleteExperienceProjectWithIds = deleteExperienceProject.bind(
            null,
            workExperience.id,
            projectId
        )

        const res = await deleteExperienceProjectWithIds()

        stopLoading()

        if (res.error) toast.error(res.error)

        if (res.success) {
            toast.success(res.success, { className: "toast-success" })
            router.refresh()
        }
    }

    const totalProjects = workExperience.ExperienceProjects?.length || 0
    const visibleCount = getVisibleProjectsCount(workExperience.id, totalProjects)
    const visibleProjectsList = workExperience.ExperienceProjects?.slice(0, visibleCount) || []
    const hasMoreProjects = totalProjects > visibleCount
    const hasProjectsToShow = totalProjects > 0

    return (
        <>
            {hasProjectsToShow && (
                <div className='space-y-5'>
                    <div className="flex items-center gap-2 mb-3">
                        <FolderIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        <p className="text-xs lg:text-sm font-medium uppercase tracking-wider text-[#262626]/75">
                            Proyectos
                        </p>
                        <span className="text-xs lg:text-sm text-[#262626]/75">
                            ({totalProjects})
                        </span>
                    </div>
                    <div className="space-y-3">
                        {visibleProjectsList.map((project) => (
                            <div key={project.id} className="p-3 rounded-lg bg-[#262626]/3 hover:bg-[#262626]/5 transition-colors">
                                <div className="flex justify-between items-start gap-3">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs lg:text-sm font-medium text-[#262626]">
                                            {project.title}
                                        </p>
                                        <p className="text-[#262626]/75 text-xs lg:text-sm mt-1 leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>
                                    {isOwner && (
                                        <div className="flex gap-1 shrink-0">
                                            <button className={`${editButton} p-1.5`} onClick={() => onEdit(project)}>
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
                                                        title="¿Eliminar proyecto de experiencia laboral?"
                                                        description="Esta acción eliminará permanentemente este proyecto en esta experiencia de tu perfil. No podrás recuperarlo."
                                                        onClose={onClose}
                                                        onConfirm={() => {
                                                            handleDelete(project.id)
                                                            onClose()
                                                        }}
                                                        loading={loading}
                                                    />
                                                )}
                                            </ModalTrigger>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Controles Ver más/menos */}
                    <div className="flex items-center">
                        {hasMoreProjects && (
                            <button
                                onClick={() => showMoreProjects(workExperience.id)}
                                className="flex items-center gap-1 text-[#262626]/75 hover:text-[#262626] transition-colors text-xs lg:text-sm cursor-pointer"
                            >
                                <ChevronDownIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                                <span>Ver más proyectos</span>
                            </button>
                        )}

                        {visibleCount > 2 && (
                            <button
                                onClick={() => showLessProjects(workExperience.id)}
                                className="flex items-center gap-1 text-[#262626]/75 hover:text-[#262626] transition-colors text-xs lg:text-sm cursor-pointer"
                            >
                                <ChevronUpIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                                <span>Ver menos</span>
                            </button>
                        )}
                    </div>
                </div>
            )}
        </>

    )
}
