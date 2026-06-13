import { generateVacancySlug } from '@/utils/format'
import { Link } from '@/lib/I18n/navigation'
import { useVacancyInteractionStore } from '@/stores/vacancyInteractionStore'
import { useVacancyApplication } from '@/hooks/vacancy/application/useVacancyApplication'
import { ApplicationSpan } from './details/application/ApplicationSpan'
import { VacancyInList } from '@/schemas/vacancy/vacancy.schema'
import { VacancyCompanyInfo } from './details/info/VacancyCompanyInfo'
import { VacancyMainInfo } from './details/info/VacancyMainInfo'

export const VacancyCard = ({ vacancy }: { vacancy: VacancyInList }) => {
    const { applicationStatus } = useVacancyApplication({ publicId: vacancy.publicId })
    const initializeVacancyInteraction = useVacancyInteractionStore(state => state.initializeVacancyInteraction)

    initializeVacancyInteraction(
        vacancy.publicId,
        {
            isFavorite: vacancy.isFavorite ?? false,
            applicationStatus: vacancy.applicationStatus
        }
    )

    return (
        <Link href={`/vacancy/${generateVacancySlug(vacancy.title, vacancy.publicId)}`} className='group relative w-full flex flex-col gap-4 cursor-pointer p-4 rounded-lg border border-[#262626]/10 hover:border-[#262626]/20 transition-all'>

            <div className='flex flex-col gap-4 '>
                {applicationStatus && (
                    <div>
                        <ApplicationSpan applicationStatus={applicationStatus} />
                    </div>
                )}

                <VacancyCompanyInfo company={vacancy.company} />
            </div>

            <VacancyMainInfo vacancy={{
                publicId: vacancy.publicId,
                title: vacancy.title,
                limitDate: vacancy.limitDate,
                state: vacancy.state,
                workingMethod: vacancy.workingMethod,
                workdayType: vacancy.workdayType,
                isFavorite: vacancy.isFavorite,
                isExpired: vacancy.isExpired,
                isPaused: vacancy.isPaused
            }} />

        </Link>
    )
}
