import { getDaysUntilClose } from "@/utils/format"
import { BriefcaseIcon, ClockIcon, MapPinIcon, NoSymbolIcon, PauseCircleIcon } from "@heroicons/react/24/outline"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { VacancyFavoriteButton } from "../VacancyFavoriteButton"

type VacancyMainInfoProps = {
    vacancy: {
        publicId: Vacancy['publicId'],
        title: Vacancy['title'],
        limitDate: Vacancy['limitDate'],
        state: Vacancy['state'],
        workingMethod: Vacancy['workingMethod'],
        workdayType: Vacancy['workdayType'],
        isFavorite: Vacancy['isFavorite'],
        isExpired: Vacancy['isExpired'],
        isPaused: Vacancy['isPaused']
    },
    isVacancyDetails?: boolean
}

export const VacancyMainInfo = ({ vacancy, isVacancyDetails = false }: VacancyMainInfoProps) => {
    return (
        <div className="flex flex-col gap-4">
            <h3 className="text-[#262626] text-sm lg:text-base font-semibold leading-tight line-clamp-3 group-hover:text-[#F2A922] transition-colors">
                {vacancy.title}
            </h3>

            <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-4'>
                <div className='flex flex-wrap gap-x-2 gap-y-1 text-xs lg:text-sm text-[#262626]/75'>
                    <span className="px-3 py-1 rounded-full bg-[#262626]/5 text-[#262626]/75 inline-flex items-center gap-2">
                        <MapPinIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        {`${vacancy.state.name}, México`}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#262626]/5 text-[#262626]/75 inline-flex items-center gap-1.5">
                        <BriefcaseIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        {vacancy.workingMethod.name}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#262626]/5 text-[#262626]/75 inline-flex items-center gap-1.5">
                        <ClockIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        {vacancy.workdayType.name}
                    </span>
                </div>

                <div className='flex justify-between items-center gap-2'>
                    {vacancy.isExpired ? (
                        <span className="inline-flex items-center justify-center gap-2 shrink-0 px-3 py-1 rounded-full bg-red-100 text-red-600 text-xs lg:text-sm whitespace-nowrap">
                            <NoSymbolIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                            Expirada
                        </span>
                    ) : vacancy.isPaused ? (
                        <span className="inline-flex items-center justify-center gap-2 shrink-0 px-3 py-1 rounded-full bg-amber-100 text-amber-600 text-xs lg:text-sm whitespace-nowrap">
                            <PauseCircleIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                            Pausada
                        </span>
                    ) : (
                        <span className="text-center shrink-0 px-3 py-1 rounded-full bg-[#262626]/5 text-[#262626]/75 text-xs lg:text-sm whitespace-nowrap">
                            {getDaysUntilClose(vacancy.limitDate)}
                        </span>
                    )}

                    {vacancy.isFavorite !== null && (
                        <div className={`flex items-center sm:absolute sm:top-4 ${isVacancyDetails ? 'sm:right-12' : 'sm:right-4'} `}>
                            <VacancyFavoriteButton publicId={vacancy.publicId}/>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
