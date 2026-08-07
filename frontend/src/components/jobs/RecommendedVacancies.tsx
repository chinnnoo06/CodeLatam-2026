"use client"

import { Spinner } from '@/components/ui/Spinner'
import { VacanciesList } from '@/components/vacancy/VacanciesList'
import { useRestoreScroll } from '@/hooks/ui/useRestoreFeedScroll'
import { useGetRecommendedVacancies } from '@/hooks/vacancy/useGetRecommendedVacancies'
import { Candidate } from '@/schemas/user/candidate/candidate.schema'
import { surface } from '@/utils/styles/surface'
import { BuildingOffice2Icon, ClockIcon, CpuChipIcon, MapPinIcon } from '@heroicons/react/24/outline'

export const RecommendedVacancies = ({ name }: { name: Candidate['name'] }) => {
    const { vacancies, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetRecommendedVacancies()
    useRestoreScroll('vacanciesFeed', vacancies.length)
    
    const recommendationFilters = [
        { icon: BuildingOffice2Icon, title: "Modalidad de trabajo" },
        { icon: ClockIcon, title: "Tipo de jornada" },
        { icon: MapPinIcon, title: "Ubicación" },
        { icon: CpuChipIcon, title: "Tecnologías" },
    ]

    return (
        <div className='w-full h-full'>
            <div className={`${surface} flex flex-col mb-5 p-5`}>
                <p className="text-sm lg:text-base text-[#262626]/75 pb-5">
                    Hola <span className="font-medium text-[#262626]">{name}</span>, recomendamos vacantes según estos criterios de tu perfil:
                </p>

                <div className="flex flex-wrap gap-2">
                    {recommendationFilters.map((filter) => (
                        <div key={filter.title} className="flex items-center gap-2 rounded-full border border-[#262626]/15 px-3 py-1.5 hover:border-[#F2A922] transition-colors duration-300">
                            <filter.icon className="w-3.5 h-3.5 text-[#F2A922] stroke-2 shrink-0" />
                            <span className="text-xs lg:text-sm text-[#262626]/75">
                                {filter.title}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {isLoading ? (
                <div className='flex flex-col justify-center w-full h-full min-h-[30vh]'>
                    <Spinner />
                </div>
            ) : (
                <VacanciesList
                    vacancies={vacancies}
                    fetchNextPage={fetchNextPage}
                    hasNextPage={hasNextPage ?? false}
                    isFetchingNextPage={isFetchingNextPage}
                />
            )}
        </div>
    )
}
