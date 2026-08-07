import { useState } from "react";
import { useFormStatus } from "@/hooks/form/useFormStatus";
import { ExperienceProjectForm } from "@/schemas/user/candidate/workExperience/workExperience.form.schema";
import { ExperienceProject, WorkExperience } from "@/schemas/user/candidate/workExperience/workExperience.schema";
import { addExperienceProject } from "@/actions/user/candidate/add-experience-project.action";
import { updateExperienceProject } from "@/actions/user/candidate/update-experience-project.action";
import { deleteExperienceProject } from "@/actions/user/candidate/delete-experience-project.action";

export const useExperienceProject = () => {
    const addStatus = useFormStatus()
    const updateStatus = useFormStatus()
    const deleteStatus = useFormStatus()

    const [errorAdd, setErrorAdd] = useState<string | null>(null)
    const [successAdd, setSuccessAdd] = useState<string | null>(null)

    const [errorUpdate, setErrorEdit] = useState<string | null>(null)
    const [successUpdate, setSuccessEdit] = useState<string | null>(null)

    const [errorDelete, setErrorDelete] = useState<string | null>(null)
    const [successDelete, setSuccessDelete] = useState<string | null>(null)

    const handleAddExperienceProject = async (workExperienceId: WorkExperience['id'], data: ExperienceProjectForm) => {
        if (addStatus.loading) return

        setErrorAdd(null)
        setSuccessAdd(null)

        addStatus.startLoading()

        const res = await addExperienceProject(workExperienceId, data)

        if (res.error) setErrorAdd(res.error)

        if (res.success) setSuccessAdd(res.success)

        addStatus.stopLoading()
    }

    const handleUpdateExperienceProject = async (workExperienceId: WorkExperience['id'], experienceProjectId: ExperienceProject['id'], data: ExperienceProjectForm) => {
        if (updateStatus.loading) return

        setErrorEdit(null)
        setSuccessEdit(null)

        updateStatus.startLoading()

        const res = await updateExperienceProject(workExperienceId, experienceProjectId, data)

        if (res.error) setErrorEdit(res.error)

        if (res.success) setSuccessEdit(res.success)

        updateStatus.stopLoading()
    }

    const handleDeleteExperienceProject = async (workExperienceId: WorkExperience['id'], experienceProjectId: ExperienceProject['id']) => {
        if (deleteStatus.loading) return

        setErrorDelete(null)
        setSuccessDelete(null)

        deleteStatus.startLoading()

        const res = await deleteExperienceProject(workExperienceId, experienceProjectId)

        if (res.error) setErrorDelete(res.error)

        if (res.success) setSuccessDelete(res.success)

        deleteStatus.stopLoading()
    }

    return {
        addExperienceProject: {
            handleAddExperienceProject,
            loading: addStatus.loading,
            error: errorAdd,
            success: successAdd
        },

        updateExperienceProject: {
            handleUpdateExperienceProject,
            loading: updateStatus.loading,
            error: errorUpdate,
            success: successUpdate
        },

        deleteExperienceProject: {
            handleDeleteExperienceProject,
            loading: deleteStatus.loading,
            error: errorDelete,
            success: successDelete
        }
    }
}
