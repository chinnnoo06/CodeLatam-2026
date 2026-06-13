"use client"

import { Spinner } from "@/components/ui/Spinner"
import { VacanciesList } from "../VacanciesList"
import { useGetAppliedVacancies } from "@/hooks/vacancy/useGetAppliedVacancies"
import { ApplicationStatus } from "@/schemas/enums/status.schema"

export const MyAppliedVacancies = ({ status }: {status?: ApplicationStatus}) => {
    const { vacancies, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetAppliedVacancies({status})

    return (
        <div className='w-full h-full pt-4'>
            {isLoading ? (
                <div className='flex flex-col justify-center w-full h-full min-h-[30vh]'>
                    <Spinner />
                </div>
            ) : (
                <>
                    {vacancies && (
                        <VacanciesList
                            vacancies={vacancies}
                            fetchNextPage={fetchNextPage}
                            hasNextPage={hasNextPage ?? false}
                            isFetchingNextPage={isFetchingNextPage}
                        />
                    )}
                </>
            )}
        </div>
    )
}
