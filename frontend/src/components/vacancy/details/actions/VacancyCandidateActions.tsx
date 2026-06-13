import { useVacancyApplication } from '@/hooks/vacancy/application/useVacancyApplication'
import { toast } from 'react-toastify'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { ApplyToVacancyButton } from '../application/ApplyToVacancyButton'
import { ApplicationSpan } from '../application/ApplicationSpan'
import { CandidateChatButton } from '../application/chat/CandidateChatButton'

type VacancyCandidateActionsProps = {
    vacancy: {
        publicId: Vacancy['publicId']
        company: Vacancy['company']
        isAuthor: Vacancy['isAuthor']
        isExpired: Vacancy['isExpired']
        isPaused: Vacancy['isPaused']
        application: Vacancy['application']
    },
    isModal: boolean
    onCloseModal?: () => void
}

export const VacancyCandidateActions = ({ vacancy, isModal, onCloseModal }: VacancyCandidateActionsProps) => {
    const { applicationStatus } = useVacancyApplication({ publicId: vacancy.publicId })

    const handleSuccess = (msg: string) => toast.success(msg, { className: "toast-success" })
    const handleError = (msg: string) => toast.error(msg)

    return (

        <div className="px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 border-t border-[#262626]/25">
            {(!vacancy.isExpired && !vacancy.isPaused) ? (
                <>
                    <div className="flex flex-col gap-1">
                        <span className={`text-xs lg:text-sm font-medium uppercase ${applicationStatus === null ? 'text-[#F2A922]' : 'text-blue-600'}`}>
                            {applicationStatus === null ? 'Convocatoria abierta' : 'Postulación activa'}
                        </span>

                        <span className="text-xs lg:text-sm text-[#262626]/75">
                            {applicationStatus === null ? 'Proceso de selección en curso' : 'Consulta el estado actual de tu postulación'}
                        </span>
                    </div>

                    {applicationStatus === null ? (
                        <ApplyToVacancyButton publicId={vacancy.publicId} onSuccess={handleSuccess} onError={handleError} isModal={isModal} />
                    ) : (
                        <div className='flex items-center gap-2'>
                            <ApplicationSpan applicationStatus={applicationStatus} />

                            {(applicationStatus === "accepted" && vacancy.application && vacancy.application.chatPreview) && (
                                <CandidateChatButton
                                    companyOwner={vacancy.company}
                                    applicationId={vacancy.application.id}
                                    vacancy={{
                                        publicId: vacancy.publicId,
                                        isAuthor: vacancy.isAuthor,
                                    }}
                                    chat={{
                                        id: vacancy.application.chatPreview.id,
                                        status: vacancy.application.chatPreview.status,
                                        hasUnreadMessages: vacancy.application.chatPreview.hasUnreadMessages
                                    }}
                                    isModal={isModal} onCloseModal={onCloseModal}
                                />
                            )}
                        </div>
                    )}
                </>
            ) : (
                <>
                    <div className="flex flex-col gap-1">
                        <span className={`text-xs lg:text-sm font-medium uppercase ${vacancy.isExpired ? 'text-red-600' : 'text-amber-600'}`}>
                            {vacancy.isExpired ? 'Vacante finalizada' : 'Vacante pausada'}
                        </span>

                        <span className="text-xs lg:text-sm text-[#262626]/75">
                            {vacancy.isExpired ? 'La convocatoria ya no acepta nuevas postulaciones' : 'Actualmente no se aceptan nuevas postulaciones'}
                        </span>
                    </div>

                    {applicationStatus !== null && (
                        <ApplicationSpan applicationStatus={applicationStatus} />
                    )}
                </>
            )}
        </div>
    )
}
