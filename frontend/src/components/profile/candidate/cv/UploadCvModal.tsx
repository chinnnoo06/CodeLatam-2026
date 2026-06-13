"use client"

import { useState, useRef } from "react"
import { DocumentIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { deleteButton, primaryButton, secondaryButton } from "@/utils/styles/button"
import { useFormStatus } from "@/hooks/form/useFormStatus"
import { useRouter } from "next/navigation"
import { deleteCv } from "@/actions/candidate/delete-cv.action"
import { toast } from "react-toastify"
import { updateCv } from "@/actions/candidate/update-cv.action"
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll"

type UploadCvModalProps = {
    isOpen: boolean
    onClose: () => void
    actualCV: string | null
}

export const UploadCvModal = ({ isOpen, onClose, actualCV }: UploadCvModalProps) => {
    useLockBodyScroll()
    const router = useRouter()
    const fileInputRef = useRef<HTMLInputElement | null>(null)

    const [cvFile, setCvFile] = useState<File | null>(null)
    const [removeCurrentFile, setRemoveCurrentFile] = useState(false)

    const { loading, startLoading, stopLoading } = useFormStatus()

    const hasCurrentCV = !!actualCV

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]

        if (file) {
            setCvFile(file)
            setRemoveCurrentFile(false)
        }
    }

    const handleRemoveNewFile = () => {
        setCvFile(null)
    }

    const handleRemoveCurrentFile = async () => {
        startLoading()
        const res = await deleteCv()

        if (res.error) toast.error(res.error)
        if (res.success) {
            toast.success(res.success, { className: "toast-success" })
            router.refresh()
        }

        setRemoveCurrentFile(true)
        setCvFile(null)

        stopLoading()
    }

    const handleConfirm = async () => {
        if (!cvFile) return

        startLoading()

        const res = await updateCv(cvFile)

        if (res.error) toast.error(res.error)
        if (res.success) {
            toast.success(res.success, { className: "toast-success" })
            router.refresh()
        }

        stopLoading()
        onClose()
    }

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center px-4 backdrop-blur-sm bg-black/40 transition-opacity duration-300 
                       ${isOpen ? 'opacity-100' : 'opacity-0'}`}
            onClick={onClose}
        >
            <div className={`relative max-w-2xl w-full bg-white rounded-lg shadow-lg transition-all duration-300 ease-out origin-center 
                ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2"}`} onClick={(e) => e.stopPropagation()}>
                    
                <div className="flex items-center justify-between py-2 px-4 border-b border-[#262626]/25 bg-white rounded-t-xl">
                    <h3 className="text-base lg:text-lg font-semibold">
                        Editar CV
                    </h3>
                    <button onClick={onClose}>
                        <XMarkIcon className="w-5 h-5 lg:w-6 lg:h-6" />
                    </button>
                </div>

                <div className="p-4">
                    <div className="flex flex-col items-center gap-4">
                        <div
                            className="w-full h-28 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#F2A922] transition"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <DocumentIcon className="w-8 h-8 text-[#262626]/70" />

                            {cvFile ? (
                                <p className="text-xs lg:text-sm mt-2 text-center">
                                    {cvFile.name}
                                </p>
                            ) : (
                                <p className="text-xs lg:text-sm mt-2 text-center text-[#262626]/70">
                                    Subir CV
                                </p>
                            )}
                        </div>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            className="hidden"
                        />

                        {/* Actions */}
                        <div className="flex flex-col items-center gap-3 w-full">

                            {/* Eliminar archivo actual */}
                            {hasCurrentCV && !cvFile && !removeCurrentFile && (
                                <button
                                    onClick={handleRemoveCurrentFile}
                                    className={deleteButton}
                                >
                                    <TrashIcon className="w-4 h-4" />
                                    {loading ? 'Cargando...' : 'Eliminar CV actual'}
                                </button>
                            )}

                            {/* Quitar nuevo archivo */}
                            {cvFile && (
                                <button onClick={handleRemoveNewFile} className={deleteButton}>
                                    <TrashIcon className="w-4 h-4" />
                                    Quitar archivo seleccionado
                                </button>
                            )}
                        </div>

                        <p className="text-xs lg:text-sm text-[#262626]/75 text-center">
                            Formatos permitidos: PDF <br />
                            Tamaño máximo: 5MB
                        </p>
                    </div>
                </div>

                {/* Footer */}
                {cvFile && (
                    <div className="px-4 pb-4 bg-white rounded-b-xl flex gap-3">
                        <button
                            onClick={onClose}
                            className={`${secondaryButton} w-1/2 justify-center`}
                        >
                            Cancelar
                        </button>

                        <button
                            onClick={handleConfirm}
                            className={`${primaryButton} w-1/2 justify-center`}
                            disabled={loading}
                        >
                            {loading ? "Cargando..." : "Actualizar"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}