import { useState } from 'react'
import { useAuthStore } from '@/stores/authStore'
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline'

import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { VacancyOptionModal } from './details/VacancyOptionModal'
import { VacancyCompanyActions } from './details/actions/VacancyCompanyActions'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { ApplicationsList } from './details/application/ApplicationsList'
import { VacancySecondaryInfo } from './details/info/VacancySecundaryInfo'
import { VacancyCompanyInfo } from './details/info/VacancyCompanyInfo'
import { VacancyCandidateActions } from './details/actions/VacancyCandidateActions'
import { VacancyMainInfo } from './details/info/VacancyMainInfo'

type VacancyDetailsProps = {
    vacancy: Vacancy
    isModal: boolean
    onCloseModal?: () => void
    isDesktop: boolean
}

export const VacancyDetails = ({ vacancy, isModal, isDesktop, onCloseModal }: VacancyDetailsProps) => {
    const candidate = useAuthStore(store => store.candidate)
    const [showCandidates, setShowCandidates] = useState(false)

    const canApply = candidate !== null
    const canManageVacancy = vacancy.isAuthor

    return (
        <div className={`relative flex flex-col gap-4 py-2 lg:py-4 w-full lg:h-[80vh] lg:rounded-lg bg-white ${(isModal && isDesktop) && 'shadow-lg'} ${(!isModal && isDesktop) && 'border border-[#262626]/25'}`}>

            <ModalTrigger
                renderTrigger={(onOpen) => (
                    <button
                        className="absolute top-4 right-4 text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-200 cursor-pointer"
                        onClick={onOpen}
                    >
                        <EllipsisHorizontalIcon className="w-5 h-5 lg:w-6 lg:h-6 " />
                    </button>
                )}
            >
                {(onClose, isOpen) => (
                    <VacancyOptionModal
                        vacancy={{
                            publicId: vacancy.publicId,
                            title: vacancy.title,
                            applicationCount: vacancy.applicationCount,
                            isAuthor: vacancy.isAuthor,
                            userPublicId: vacancy.company.user.publicId
                        }}
                        isModal={isModal}
                        isOpen={isOpen}
                        onClose={onClose}
                        onCloseModal={onCloseModal}
                    />
                )}
            </ModalTrigger>

            <div className='px-4'>
                <VacancyCompanyInfo company={vacancy.company} isAuthor={vacancy.isAuthor} onCloseModal={onCloseModal} />
            </div>

            <div className='px-4'>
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
                }}
                    isVacancyDetails={true} />
            </div>

            {canApply && (
                < VacancyCandidateActions vacancy={{
                    publicId: vacancy.publicId,
                    company: vacancy.company,
                    isAuthor: vacancy.isAuthor,
                    isExpired: vacancy.isExpired,
                    isPaused: vacancy.isPaused,
                    application: vacancy.application
                }} isModal={isModal && isDesktop} onCloseModal={onCloseModal} />
            )}

            {canManageVacancy && (
                <VacancyCompanyActions vacancy={{
                    publicId: vacancy.publicId,
                    companyPublicId: vacancy.company.user.publicId,
                    limitDate: vacancy.limitDate,
                    isExpired: vacancy.isExpired,
                    isPaused: vacancy.isPaused,
                    applicacionsCount: vacancy.applicationCount
                }}
                    isModal={isModal && isDesktop}
                    showCandidates={showCandidates}
                    onToggleCandidates={() => setShowCandidates(prev => !prev)}
                />
            )}

            {(canManageVacancy && showCandidates) ? (
                <ApplicationsList vacancy={{
                    publicId: vacancy.publicId,
                    isAuthor: vacancy.isAuthor,
                }} isModal={isModal} onCloseModal={onCloseModal} />
            ) : (
                <VacancySecondaryInfo vacancy={{
                    technologiesRequired: vacancy.technologiesRequired,
                    description: vacancy.description,
                    address: vacancy.address
                }} />
            )}

        </div>
    )
}