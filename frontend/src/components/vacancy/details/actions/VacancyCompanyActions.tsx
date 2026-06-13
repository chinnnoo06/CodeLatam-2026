import { ConfirmationModal } from "@/components/ui/ConfirmationModal"
import { useVacancy } from "@/hooks/vacancy/useVacancy"
import { primaryButton } from "@/utils/styles/button"
import { input } from "@/utils/styles/form"
import { ChevronDownIcon, UsersIcon } from "@heroicons/react/24/outline"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { useModalPresence } from "@/hooks/ui/useModalPresence"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { UpdateVacancyLimitDate, UpdateVacancyLimitDateSchema } from "@/schemas/vacancy/vacancy.form.schema"

type VacancyCompanyActionsProps = {
    vacancy: {
        publicId: Vacancy['publicId'],
        companyPublicId: Vacancy['company']['user']['publicId']
        limitDate: Vacancy['limitDate']
        isExpired: Vacancy['isExpired']
        isPaused: Vacancy['isPaused']
        applicacionsCount: Vacancy['applicationCount']
    },
    isModal: boolean,
    showCandidates: boolean,
    onToggleCandidates: () => void
}

export const VacancyCompanyActions = ({ vacancy, isModal, showCandidates, onToggleCandidates }: VacancyCompanyActionsProps) => {
    const { isOpen, isRendered, openModal, closeModal } = useModalPresence()
    const [pendingData, setPendingData] = useState<UpdateVacancyLimitDate | null>(null)
    const { togglePausedVacancy, updateVacancyLimitDate } = useVacancy({ publicId: vacancy.companyPublicId })

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(UpdateVacancyLimitDateSchema),
        defaultValues: { limitDate: vacancy.limitDate }
    })

    useEffect(() => {
        if (togglePausedVacancy.error) toast.error(togglePausedVacancy.error)
        if (togglePausedVacancy.success) toast.success(togglePausedVacancy.success, { className: "toast-success" })

        if (updateVacancyLimitDate.error) toast.error(updateVacancyLimitDate.error)
        if (updateVacancyLimitDate.success) toast.success(updateVacancyLimitDate.success, { className: "toast-success" })

    }, [togglePausedVacancy.error, togglePausedVacancy.success, updateVacancyLimitDate.error, updateVacancyLimitDate.success])

    const onSubmitUpdateLimitDate = async (data: UpdateVacancyLimitDate) => {
        setPendingData(data)
        openModal()
    }

    return (
        <div className="px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 border-t border-[#262626]/25">

            <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex items-center gap-2 px-4 h-8 rounded-lg border border-[#262626]/25 hover:border-[#F2A922]/80 cursor-pointer">
                    <ModalTrigger
                        renderTrigger={(onOpen) => (
                            <button onClick={onOpen} aria-label={vacancy.isPaused ? 'Reanudar convocatoria' : 'Pausar convocatoria'}
                                className={`relative shrink-0 w-10 h-5 rounded-full border transition-all duration-200 outline-none
                                focus-visible:ring-2 focus-visible:ring-[#F2A922]/40 disabled:opacity-50 disabled:cursor-not-allowed
                                ${vacancy.isPaused
                                        ? 'bg-[#262626]/10 border-[#262626]/20'
                                        : 'bg-[#F2A922] border-[#E09B1A]'
                                    }
                        `}
                            >
                                <span className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white shadow-sm transition-all duration-200 ${vacancy.isPaused ? 'left-0.75' : 'left-4.75'}`} />
                            </button>
                        )}
                    >
                        {(onClose, isOpen) => (
                            <ConfirmationModal
                                title="Confirmar Acción"
                                description={vacancy.isPaused ? '¿Quieres reactivar esta vacante? Al reactivarla, volverá a mostrarse disponible para los candidatos y podrás continuar recibiendo postulaciones.'
                                    : '¿Quieres pausar esta vacante? La vacante dejará de mostrarse temporalmente a los candidatos, pero el proceso no finalizará y podrás reactivarla en cualquier momento.'}
                                onClose={onClose}
                                isOpen={isOpen}
                                onConfirm={async () => {
                                    await togglePausedVacancy.handlePausedStatusVacancy(vacancy.isPaused, vacancy.publicId)
                                    onClose()
                                }}
                                loading={togglePausedVacancy.loading}
                                overModal={isModal}
                            />
                        )}
                    </ModalTrigger>

                    <span className='text-xs lg:text-sm text-[#262626]/75'>
                        {vacancy.isPaused ? 'Vacante Pausada' : 'Vacante Activa'}
                    </span>
                </div>
                <button
                    type="button"
                    onClick={onToggleCandidates}
                    className='flex gap-1 items-center rounded-lg bg-white border border-[#262626]/25 text-[#262626]/75 transition-all duration-300 text-xs lg:text-sm hover:border-[#F2A922]/80 px-4 h-8 cursor-pointer'
                >
                    <UsersIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                    <span>{showCandidates ? 'Ver Detalles Vacante' : `Ver Postulados (${vacancy.applicacionsCount})`}</span>
                    <ChevronDownIcon className={`w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2 transition-transform duration-300 ${showCandidates ? 'rotate-180' : 'rotate-0'}`} />
                </button>
            </div>

            <form onSubmit={handleSubmit(onSubmitUpdateLimitDate)} className="flex flex-col items-center gap-2">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <label className={`block text-xs lg:text-sm ${vacancy.isExpired ? 'text-red-500 font-medium' : 'text-[#262626]/75'}`}>
                        {vacancy.isExpired ? 'Fecha expirada*' : 'Fecha límite'}
                    </label>

                    <div className="flex items-center gap-2 shrink-0">
                        <input
                            type="date"
                            {...register('limitDate')}
                            className='flex gap-1 items-center rounded-lg bg-white border border-[#262626]/25 text-[#262626]/75 transition-all duration-300 text-xs lg:text-sm hover:border-[#F2A922]/80 px-4 h-8 cursor-pointer'
                        />
                        <button type="submit" disabled={updateVacancyLimitDate.loading} className={primaryButton}>
                            {updateVacancyLimitDate.loading ? 'Guardando...' : 'Guardar'}
                        </button>
                    </div>
                </div>

                {errors.limitDate && (
                    <span className="text-[10px] lg:text-xs text-red-500 w-full">
                        {errors.limitDate.message as string}
                    </span>
                )}
            </form>

            {isRendered && (
                <ConfirmationModal
                    title="Confirmar Acción"
                    description="¿Quieres actualizar la fecha límite de esta vacante? Los candidatos verán la nueva fecha inmediatamente."
                    isOpen={isOpen}
                    onClose={closeModal}
                    onConfirm={async () => {
                        if (!pendingData) return
                        await updateVacancyLimitDate.handleUpdateLimitDate(pendingData, vacancy.publicId)
                        closeModal()
                    }}
                    loading={updateVacancyLimitDate.loading}
                    overModal={isModal}
                />
            )}
        </div>
    )
}