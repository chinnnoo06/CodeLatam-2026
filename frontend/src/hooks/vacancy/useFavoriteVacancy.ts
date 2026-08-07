import { useState } from "react"
import { InfiniteData, useQueryClient } from "@tanstack/react-query"
import { toggleFavoriteVacancy } from "@/actions/vacancy/toggle-favorite-vacancy.action"
import { useFormStatus } from "../form/useFormStatus"
import { useVacancyInteractionStore } from "@/stores/vacancyInteractionStore"
import { VacanciesResponse } from "@/schemas/vacancy/vacancy.response.schema"
import { VacancyInList } from "@/schemas/vacancy/vacancy.schema"

export const useFavoriteVavancy = ({ publicId }: { publicId: string }) => {
    const setIsFavorite = useVacancyInteractionStore(store => store.setIsFavorite)

    const isFavorite = useVacancyInteractionStore(store => store.VacancyInteractions[publicId]?.isFavorite) ?? false

    const [error, setError] = useState<string | null>(null)
    const { loading, startLoading, stopLoading } = useFormStatus()

    const queryClient = useQueryClient()

    const updateCache = (updater: (vacancies: VacancyInList[]) => VacancyInList[]) => {
        queryClient.setQueryData<InfiniteData<VacanciesResponse>>(
            ["favoriteVacancies"],
            oldData => {
                if (!oldData) return oldData

                return {
                    ...oldData,
                    pages: oldData.pages.map(page => ({
                        ...page,
                        vacancies: updater(page.vacancies)
                    }))
                }
            }
        )
    }

    const handleClick = async () => {
        if (loading) return
        
        startLoading()

        setError(null)

        const nextState = !isFavorite

        setIsFavorite(publicId, nextState)

        if (!nextState) {
            updateCache(vacancies => vacancies.filter(vacancy => vacancy.publicId !== publicId))
        }

        const res = await toggleFavoriteVacancy(publicId, nextState)

        if (res.error) {
            setIsFavorite(publicId, !nextState)

            if (!nextState) {
                await queryClient.resetQueries({
                    queryKey: ['favoriteVacancies']
                })
            }

            setError(res.error)
            stopLoading()
            return
        }

        if (nextState) {
            await queryClient.resetQueries({
                queryKey: ['favoriteVacancies']
            })
        }

        stopLoading()
    }

    return {
        isFavorite,
        loading,
        handleClick,
        error
    }
}