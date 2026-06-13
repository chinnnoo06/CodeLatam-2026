"use client"

import { Spinner } from "@/components/ui/Spinner"
import { VacanciesList } from "../VacanciesList"
import { useGetCompanyVacancies } from "@/hooks/vacancy/useGetCompanyVacancies"
import { SimpleStatus } from "@/schemas/enums/status.schema"

type MyVacanciesProps = {
    publicId: string,
    status?: SimpleStatus
}

export const MyVacancies = ({ publicId, status }: MyVacanciesProps) => {
    const { vacancies, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetCompanyVacancies({publicId, status})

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
