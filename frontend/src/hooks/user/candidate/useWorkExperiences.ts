import { useState } from "react";
import { useFormStatus } from "@/hooks/form/useFormStatus";
import { WorkExperienceForm } from "@/schemas/user/candidate/workExperience/workExperience.form.schema";
import { addWorkExperience } from "@/actions/user/candidate/add-work-experience.action";
import { WorkExperience } from "@/schemas/user/candidate/workExperience/workExperience.schema";
import { updateWorkExperience } from "@/actions/user/candidate/update-work-experience.action";
import { deleteWorkExperience } from "@/actions/user/candidate/delete-work-experience.action";

export const useWorkExperience = () => {
    const addStatus = useFormStatus()
    const updateStatus = useFormStatus()
    const deleteStatus = useFormStatus()

    const [errorAdd, setErrorAdd] = useState<string | null>(null)
    const [successAdd, setSuccessAdd] = useState<string | null>(null)

    const [errorUpdate, setErrorEdit] = useState<string | null>(null)
    const [successUpdate, setSuccessEdit] = useState<string | null>(null)

    const [errorDelete, setErrorDelete] = useState<string | null>(null)
    const [successDelete, setSuccessDelete] = useState<string | null>(null)

    const handleAddWorkExperience = async (data: WorkExperienceForm) => {
        if (addStatus.loading) return

        setErrorAdd(null)
        setSuccessAdd(null)

        addStatus.startLoading()

        const res = await addWorkExperience(data)

        if (res.error) setErrorAdd(res.error)

        if (res.success) setSuccessAdd(res.success)

        addStatus.stopLoading()
    }

    const handleUpdateWorkExperience = async (workExperienceId: WorkExperience['id'], data: WorkExperienceForm) => {
        if (updateStatus.loading) return

        setErrorEdit(null)
        setSuccessEdit(null)

        updateStatus.startLoading()

        const res = await updateWorkExperience(workExperienceId, data)

        if (res.error) setErrorEdit(res.error)

        if (res.success) setSuccessEdit(res.success)

        updateStatus.stopLoading()
    }

    const handleDeleteWorkExperience = async (workExperienceId: WorkExperience['id']) => {
        if (deleteStatus.loading) return

        setErrorDelete(null)
        setSuccessDelete(null)

        deleteStatus.startLoading()

        const res = await deleteWorkExperience(workExperienceId)

        if (res.error) setErrorDelete(res.error)

        if (res.success) setSuccessDelete(res.success)

        deleteStatus.stopLoading()
    }

    return {
        addWorkExperience: {
            handleAddWorkExperience,
            loading: addStatus.loading,
            error: errorAdd,
            success: successAdd
        },

        updateWorkExperience: {
            handleUpdateWorkExperience,
            loading: updateStatus.loading,
            error: errorUpdate,
            success: successUpdate
        },

        deleteWorkExperience: {
            handleDeleteWorkExperience,
            loading: deleteStatus.loading,
            error: errorDelete,
            success: successDelete
        }
    }
}
