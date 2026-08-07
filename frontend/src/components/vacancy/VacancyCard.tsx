import { generateVacancySlug } from '@/utils/format'
import { Link } from '@/lib/I18n/navigation'
import { useVacancyInteractionStore } from '@/stores/vacancyInteractionStore'
import { useVacancyApplication } from '@/hooks/vacancy/application/useVacancyApplication'
import { ApplicationSpan } from './details/application/ApplicationSpan'
import { VacancyInList } from '@/schemas/vacancy/vacancy.schema'
import { VacancyMainInfo } from './details/info/VacancyMainInfo'
import { UserInfo } from '../ui/UserInfo'
import { surfaceInteractive } from '@/utils/styles/surface'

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
        <Link href={`/vacancy/${generateVacancySlug(vacancy.title, vacancy.publicId)}`} scroll={false} className={`group relative w-full flex flex-col gap-5 cursor-pointer p-5 ${surfaceInteractive}`}>

            <div className='flex flex-col gap-5 '>
                {applicationStatus && (
                    <div>
                        <ApplicationSpan applicationStatus={applicationStatus} />
                    </div>
                )}

                <UserInfo user={{
                    publicId: vacancy.company.user.publicId,
                    userName: vacancy.company.user.userName,
                    profilePhoto: vacancy.company.user.profilePhoto,
                    name: vacancy.company.name,
                    role: vacancy.company.user.role,
                }} isOwner={false} />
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
