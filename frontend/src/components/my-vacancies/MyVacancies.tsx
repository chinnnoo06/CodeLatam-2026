"use client"

import { Spinner } from "@/components/ui/Spinner"
import { VacanciesList } from "@/components/vacancy/VacanciesList"
import { useGetCompanyVacancies } from "@/hooks/vacancy/useGetCompanyVacancies"
import { SimpleStatus } from "@/schemas/enums.schema"
import { usePersistedStatus } from "@/hooks/ui/usePersistedStatus"

export const MyVacancies = ({ publicId }: { publicId: string, }) => {
    const status = usePersistedStatus<SimpleStatus>({
        paramKey: "status",
        validValues: ["active", "inactive"],
        basePath: "/my-vacancies"
    })

    const { vacancies, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetCompanyVacancies({ publicId, status })

    return (
        <div className='w-full h-full pt-5'>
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
