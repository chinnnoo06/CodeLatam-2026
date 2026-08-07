import { ConfirmationModal } from "@/components/ui/ConfirmationModal"
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll"
import { usePublication } from "@/hooks/publication/usePublication"
import { modalOptionsButton } from "@/utils/styles/button"
import { useRouter } from "@/lib/I18n/navigation"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { createPortal } from "react-dom"
import { Publication } from "@/schemas/publication/publication.schema"
import { Candidate } from "@/schemas/user/candidate/candidate.schema"
import { Company } from "@/schemas/user/company/company.schema"

type PublicationOptionsModalProps = {
    isAuthor: Publication['isAuthor']
    userPublicId: Candidate['user']['publicId'] | Company['user']['publicId']
    publicationPublicId: Publication['publicId']
    isModal?: boolean
    isOpen: boolean
    onClose: () => void
    onCloseModal?: () => void
}

export const PublicationOptionsModal = ({ isAuthor, userPublicId, publicationPublicId, isModal = false, isOpen, onClose, onCloseModal }: PublicationOptionsModalProps) => {
    useLockBodyScroll()
    const router = useRouter()
    const [view, setView] = useState<"options" | "confirm">("options")
    const { deletePublication } = usePublication({ publicId: userPublicId })

    useEffect(() => {
        if (deletePublication.error) toast.error(deletePublication.error)
    }, [deletePublication.error])

    useEffect(() => {
        if (deletePublication.success) {
            toast.success(deletePublication.success, { className: "toast-success" })
            if (onCloseModal) onCloseModal()
        }
    }, [deletePublication.success])

    const copyPublicationLink = async () => {
        try {
            const url = `${process.env.NEXT_PUBLIC_DOMAIN}/publication/${publicationPublicId}`

            await navigator.clipboard.writeText(url)

            toast.success("Link copiado correctamente", { className: "toast-success" })
        } catch (error) {
            console.error("Error al copiar:", error)
        }
    }

    const handleGoToEdit = () => {
        const url = `/publication/${publicationPublicId}/edit`

        if (onCloseModal) {
            setTimeout(() => {
                router.push(url)
            }, 50)
            onCloseModal()
        } else {
            router.push(url)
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
                                Copiar Link de la Publicación
                            </button>
                            <div className="border-t border-[#262626]/25" />

                            {isAuthor && (
                                <>
                                    <button onClick={handleGoToEdit} className={modalOptionsButton}>
                                        Editar Publicación
                                    </button>
                                    <div className="border-t border-[#262626]/25" />
                                    <button
                                        className={`${modalOptionsButton} text-red-600/75`}
                                        onClick={() => setView("confirm")}
                                    >
                                        Eliminar Publicación
                                    </button>
                                    <div className="border-t border-[#262626]/25" />
                                </>
                            )}

                            {!isAuthor && (
                                <>
                                    <button className={modalOptionsButton}>
                                        Reportar Publicación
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
                    description='¿Quieres eliminar esta publicación?'
                    onClose={() => setView("options")}
                    onConfirm={async () => {
                        await deletePublication.handleDeletePublication(publicationPublicId)
                        onClose()
                    }}
                    loading={deletePublication.loading}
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
