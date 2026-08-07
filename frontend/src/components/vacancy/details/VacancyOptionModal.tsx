import { ConfirmationModal } from "@/components/ui/ConfirmationModal"
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll"
import { generateVacancySlug } from "@/utils/format"
import { modalOptionsButton } from "@/utils/styles/button"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { useVacancy } from "@/hooks/vacancy/useVacancy"
import { createPortal } from "react-dom"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { Company } from "@/schemas/user/company/company.schema"

type VacancyOptionModalProps = {
    vacancy: {
        publicId: Vacancy['publicId']
        title: Vacancy['title'],
        applicationCount: Vacancy['applicationCount']
        isAuthor: Vacancy['isAuthor']
        userPublicId: Company['user']['publicId']
    }
    isModal?: boolean
    isOpen: boolean
    onClose: () => void
    onCloseModal?: () => void
}

export const VacancyOptionModal = ({ vacancy, isModal = false, isOpen, onClose, onCloseModal }: VacancyOptionModalProps) => {
    useLockBodyScroll()

    const [view, setView] = useState<"options" | "confirm">("options")
    const { deleteVacancy } = useVacancy({ publicId: vacancy.userPublicId })

    useEffect(() => {
        if (deleteVacancy.error) toast.error(deleteVacancy.error)
    }, [deleteVacancy.error])

    useEffect(() => {
        if (deleteVacancy.success) {
            toast.success(deleteVacancy.success, { className: "toast-success" })
            if (onCloseModal) onCloseModal()
        }
    }, [deleteVacancy.success])

    const copyPublicationLink = async () => {
        try {
            const url = `${process.env.NEXT_PUBLIC_DOMAIN}/vacancy/${generateVacancySlug(vacancy.title, vacancy.publicId)}`

            await navigator.clipboard.writeText(url)

            toast.success("Link copiado correctamente", { className: "toast-success" })
        } catch (error) {
            console.error("Error al copiar:", error)
        }
    }

    if (typeof window === "undefined") return null

    const modalContent = (
        <>
            {view === "options" && (
                <div className={`fixed inset-0 z-50 flex items-center justify-center px-5 backdrop-blur-sm transition-opacity duration-300 
                        ${isModal ? 'bg-black/10' : 'bg-black/40'} ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={onClose}
                >
                    <div className={`relative max-w-lg w-full bg-white rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-out origin-center
                            ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col">
                            <button className={modalOptionsButton} onClick={copyPublicationLink}>
                                Copiar Link de la Vacante
                            </button>
                            <div className="border-t border-[#262626]/25" />

                            {vacancy.isAuthor && (
                                <>
                                    <button
                                        className={`${modalOptionsButton} text-red-600/75 disabled:opacity-50 disabled:cursor-not-allowed`}
                                        onClick={() => setView("confirm")}
                                        disabled={vacancy.applicationCount !== 0}
                                    >
                                        Eliminar Vacante
                                    </button>
                                    <div className="border-t border-[#262626]/25" />
                                </>
                            )}

                            {!vacancy.isAuthor && (
                                <>
                                    <button className={modalOptionsButton}>
                                        Reportar Vacante
                                    </button>
                                    <div className="border-t border-[#262626]/25" />
                                </>
                            )}

                            <button
                                onClick={onClose}
                                className={modalOptionsButton}
                            >
                                Cancelar
                            </button>

                        </div>
                    </div>
                </div>
            )}

            {view === "confirm" && (
                <ConfirmationModal
                    title="Confirmar Acción"
                    description='¿Quieres eliminar esta vacante?'
                    onClose={() => setView("options")}
                    onConfirm={async () => {
                        await deleteVacancy.handleDeleteVacancy(vacancy.publicId)
                        onClose()
                    }}
                    loading={deleteVacancy.loading}
                    overModal={isModal}
                />
            )}
        </>
    )

    return createPortal(
        modalContent,
        document.body
    )
}
