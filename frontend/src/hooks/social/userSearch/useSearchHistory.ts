import { addToSearchHistory } from '@/actions/social/userSearch/add-to-search-history-action'
import { removeFromSearchHistory } from '@/actions/social/userSearch/remove-from-search-history-action'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { ResultUser, SearchHistoryItem } from '@/schemas/social/userSearch/userSearch.schema'
import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

export const useSearchHistory = () => {
    const queryClient = useQueryClient()

    const deleteStatus = useFormStatus()

    const [errorAdd, setErrorAdd] = useState<string | null>(null)

    const [errorDelete, setErrorDelete] = useState<string | null>(null)

    const resetAndRefresh = async () => {
        await queryClient.invalidateQueries({
            queryKey: ['searchHistory']
        })
    }

    const handleAddToSearchHistory = async (resultUserPublicId: ResultUser['publicId']) => {
        setErrorAdd(null)

        const res = await addToSearchHistory(resultUserPublicId)

        if (res.error) return setErrorAdd(res.error)

        await resetAndRefresh()
    }


    const handleRemoveFromSearchHistory = async (itemId: SearchHistoryItem['id']) => {
        if (deleteStatus.loading) return

        setErrorDelete(null)

        deleteStatus.startLoading()

        const res = await removeFromSearchHistory(itemId)

        deleteStatus.stopLoading()

        if (res.error) return setErrorAdd(res.error)

        await resetAndRefresh()
    }

    return {
        addToSearchHistory: {
            handleAddToSearchHistory,
            error: errorAdd,
        },

        removeFromSearchHistory: {
            handleRemoveFromSearchHistory,
            loading: deleteStatus.loading,
            error: errorDelete
        }
    }
}
