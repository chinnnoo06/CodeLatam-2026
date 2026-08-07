"use client"

import { Spinner } from "@/components/ui/Spinner"
import { VacanciesList } from "@/components/vacancy/VacanciesList"
import { useGetFavoriteVacancies } from "@/hooks/vacancy/useGetFavoriteVacancies"

export const MyFavoriteVacancies = () => {
    const { vacancies, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetFavoriteVacancies()

    return (
        <div className='w-full h-full'>
            {isLoading ? (
                <div className='flex items-center justify-center min-h-[30vh]'>
                    <Spinner />
                </div>
            ) : (
                <>
                    <VacanciesList
                        vacancies={vacancies}
                        fetchNextPage={fetchNextPage}
                        hasNextPage={hasNextPage ?? false}
                        isFetchingNextPage={isFetchingNextPage}
                    />
                </>
            )}
        </div>
    )
}
