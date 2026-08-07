"use client"

import { Spinner } from '@/components/ui/Spinner'
import { VacanciesList } from '@/components/vacancy/VacanciesList'
import { useGetSearchedVacancies } from '@/hooks/vacancy/useGetSearchedVacancies'
import { useRouter } from '@/lib/I18n/navigation'
import { SearchVacanciesFiltersForm } from '@/schemas/vacancy/vacancy.form.schema'
import { fifthButton } from '@/utils/styles/button'
import { surface } from '@/utils/styles/surface'
import { ArrowLeftIcon, PlusIcon } from '@heroicons/react/24/outline'
import { useSearchParams } from 'next/navigation'

export const SearchVacanciesResults = () => {
    const router = useRouter()
    const searchParams = useSearchParams()

    const workingMethodId = searchParams.get("workingMethodId")
    const workdayTypeId = searchParams.get("workdayTypeId")
    const stateId = searchParams.get("stateId")
    const technologiesRequired = searchParams.get("technologiesRequired")
        ?.split(",")
        .map(Number)
        .filter((id) => !Number.isNaN(id)) ?? []

    const filters: SearchVacanciesFiltersForm = {
        workingMethodId: workingMethodId ? Number(workingMethodId) : undefined,
        workdayTypeId: workdayTypeId ? Number(workdayTypeId) : undefined,
        stateId: stateId ? Number(stateId) : undefined,
        technologiesRequired: technologiesRequired.length > 0 ? technologiesRequired : undefined,
    }

    const { vacancies, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetSearchedVacancies({ filters })

    return (
        <div className="w-full h-full">
            <div className={`${surface} flex justify-start mb-5 p-5`}>
                <div className="flex flex-col smallMedium:flex-row gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            const qs = searchParams.toString()
                            router.push(qs ? `/jobs/search?${qs}` : "/jobs/search")
                        }}
                        className={fifthButton}
                    >
                        <ArrowLeftIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                        Editar búsqueda
                    </button>

                    <button
                        type="button"
                        onClick={() => router.push("/jobs/search")}
                        className={fifthButton}
                    >
                        <PlusIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                        Nueva búsqueda
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className='flex flex-col justify-center w-full h-full min-h-[30vh]'>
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
