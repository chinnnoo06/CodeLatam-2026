import { useVacancyApplication } from '@/hooks/vacancy/application/useVacancyApplication'
import { primaryButton } from '@/utils/styles/button'
import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { ConfirmationModal } from '@/components/ui/ConfirmationModal'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'

type ApplyToVacancyButtonProps = {
    publicId: Vacancy['publicId']
    onSuccess: (msg: string) => void
    onError: (msg: string) => void
    isModal: boolean
}

export const ApplyToVacancyButton = ({ publicId, onSuccess, onError, isModal }: ApplyToVacancyButtonProps) => {
    const { addApplication } = useVacancyApplication({ publicId, onSuccess, onError })

    return (
        <>
            <ModalTrigger
                renderTrigger={(onOpen) => (
                    <button className={primaryButton} onClick={onOpen}>
                        Postularse Ahora
                    </button>
                )}
            >
                {(onClose, isOpen) => (
                    <ConfirmationModal
                        title="Confirmar Postulación"
                        description="¿Estás seguro de postularte a esta vacante? Tu postulación será enviada directamente a la empresa y no podrás cancelarla posteriormente."
                        onClose={onClose}
                        isOpen={isOpen}
                        onConfirm={addApplication.handleAddApplication}
                        loading={addApplication.loading}
                        overModal={isModal}
                    />
                )}
            </ModalTrigger>
        </>

    )
}
