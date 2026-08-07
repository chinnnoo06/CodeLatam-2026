import { useState } from "react";
import { useFormStatus } from "../form/useFormStatus";
import { useQueryClient } from "@tanstack/react-query";
import { addPublication } from "@/actions/publication/add-publication.action";
import { deletePublication } from "@/actions/publication/delete-publication.action";
import { updatePublication } from "@/actions/publication/update-publication.action";
import { useProfileStatsStore } from "../../stores/profileStatsStore";
import { usePublicationInteractionStore } from "../../stores/publicationInteractionStore";
import { Candidate } from "@/schemas/user/candidate/candidate.schema";
import { Company } from "@/schemas/user/company/company.schema";
import { PublicationForm } from "@/schemas/publication/publication.form.schema";
import { Publication } from "@/schemas/publication/publication.schema";

export const usePublication = ({ publicId }: { publicId: Candidate['user']['publicId'] | Company['user']['publicId'] }) => {
    const updatePublications = useProfileStatsStore(store => store.updatePublications)

    const queryClient = useQueryClient()
    const addStatus = useFormStatus()
    const updateStatus = useFormStatus()
    const deleteStatus = useFormStatus()

    const [errorAdd, setErrorAdd] = useState<string | null>(null)
    const [successAdd, setSuccessAdd] = useState<string | null>(null)

    const [errorUpdate, setErrorUpdate] = useState<string | null>(null)
    const [successUpdate, setSuccessUpdate] = useState<string | null>(null)

    const [errorDelete, setErrorDelete] = useState<string | null>(null)
    const [successDelete, setSuccessDelete] = useState<string | null>(null)

    const resetAndRefresh = async () => {
        await queryClient.resetQueries({
            queryKey: ['profilePublications', publicId]
        })
    }

    const handleAddPublication = async (data: PublicationForm, files: File[]) => {
        if (addStatus.loading) return

        setErrorAdd(null)
        setSuccessAdd(null)

        addStatus.startLoading()

        const res = await addPublication(data, files)

        addStatus.stopLoading()

        if (res.error) return setErrorAdd(res.error)

        if (res.success) setSuccessAdd(res.success)

        updatePublications(true)
        await resetAndRefresh()
    }

    const handleUpdatePublication = async (publicationPublicId: Publication['publicId'], data: PublicationForm) => {
        if (updateStatus.loading) return

        setErrorUpdate(null)
        setSuccessUpdate(null)

        updateStatus.startLoading()

        const res = await updatePublication(publicationPublicId, data)

        updateStatus.stopLoading()

        if (res.error) return setErrorUpdate(res.error)

        await queryClient.invalidateQueries({
            queryKey: ['publication', publicationPublicId]
        })

        if (res.success) setSuccessUpdate(res.success)
    }

    const handleDeletePublication = async (publicationPublicId: Publication['publicId']) => {
        if (deleteStatus.loading) return

        setErrorDelete(null)
        setSuccessDelete(null)

        const isFavorite = usePublicationInteractionStore(store => store.publicationInteractions[publicationPublicId]?.isFavorite) ?? false

        deleteStatus.startLoading()

        const res = await deletePublication(publicationPublicId)

        deleteStatus.stopLoading()

        if (res.error) return setErrorDelete(res.error)

        queryClient.removeQueries({
            queryKey: ['publication', publicationPublicId]
        })

        if (isFavorite) {
            queryClient.resetQueries({
                queryKey: ['favoritePublications']
            })

        }

        if (res.success) setSuccessDelete(res.success)
            
        updatePublications(false)
        await resetAndRefresh()
    }

    return {
        addPublication: {
            handleAddPublication,
            loading: addStatus.loading,
            error: errorAdd,
            success: successAdd
        },

        updatePublication: {
            handleUpdatePublication,
            loading: updateStatus.loading,
            error: errorUpdate,
            success: successUpdate
        },

        deletePublication: {
            handleDeletePublication,
            loading: deleteStatus.loading,
            error: errorDelete,
            success: successDelete
        }
    }
}
