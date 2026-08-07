"use client"

import { Spinner } from "@/components/ui/Spinner"
import { VacanciesList } from "@/components/vacancy/VacanciesList"
import { useGetAppliedVacancies } from "@/hooks/vacancy/useGetAppliedVacancies"
import { ApplicationStatus } from "@/schemas/enums.schema"
import { useSearchParams } from "next/navigation"

export const MyAppliedVacancies = () => {
    const searchParams = useSearchParams()
    const raw = searchParams.get("status")

    const validStatuses: ApplicationStatus[] = [
        "applied",
        "reviewing",
        "accepted",
        "rejected"
    ]

    const status: ApplicationStatus | undefined = validStatuses.includes(raw as ApplicationStatus) ? (raw as ApplicationStatus) : undefined

    const { vacancies, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetAppliedVacancies({ status })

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
