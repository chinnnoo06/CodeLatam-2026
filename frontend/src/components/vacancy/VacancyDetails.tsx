import { useState } from 'react'
import { useAuthStore } from '@/stores/authStore'
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline'

import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { VacancyOptionModal } from './details/VacancyOptionModal'
import { VacancyCompanyActions } from './details/actions/VacancyCompanyActions'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { ApplicationsList } from './details/application/ApplicationsList'
import { VacancySecondaryInfo } from './details/info/VacancySecundaryInfo'
import { VacancyCandidateActions } from './details/actions/VacancyCandidateActions'
import { VacancyMainInfo } from './details/info/VacancyMainInfo'
import { UserInfo } from '../ui/UserInfo'

type VacancyDetailsProps = {
    vacancy: Vacancy
    isModal: boolean
    onCloseModal?: () => void
    isDesktop: boolean
}

export const VacancyDetails = ({ vacancy, isModal, isDesktop, onCloseModal }: VacancyDetailsProps) => {
    const user = useAuthStore(store => store.user)
    const [showCandidates, setShowCandidates] = useState(false)

    const canApply = user && user.role === "candidate"
    const canManageVacancy = vacancy.isAuthor

    return (
        <div className={`relative flex flex-col gap-5 py-5 w-full lg:rounded-lg md:h-[80vh] bg-white ${(isModal && isDesktop) && 'shadow-2xl'} ${(!isModal && isDesktop) && 'shadow-sm'}`}>

            <ModalTrigger
                renderTrigger={(onOpen) => (
                    <button
                        className="absolute top-4 right-4 text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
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

            <div className='px-5'>
                <UserInfo user={{
                    publicId: vacancy.company.user.publicId,
                    userName: vacancy.company.user.userName,
                    profilePhoto: vacancy.company.user.profilePhoto,
                    name: vacancy.company.name,
                    role: vacancy.company.user.role,
                }} isOwner={vacancy.isAuthor ?? false } onCloseModal={onCloseModal} />
            </div>

            <div className='px-5'>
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