"use client"

import { useState, useRef, useEffect } from "react";
import { CameraIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { deleteButton, primaryButton, secondaryButton } from "@/utils/styles/button";
import { toast } from "react-toastify";
import Image from "next/image";
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll";
import { useUpdateProfilePhoto } from "@/hooks/user/useUpdateProfilePhoto";

type UploadProfilePhotoModalProps = {
    isOpen: boolean
    onClose: () => void,
    actualPhoto: string
}

export const UploadProfilePhotoModal = ({ isOpen, onClose, actualPhoto }: UploadProfilePhotoModalProps) => {
    useLockBodyScroll()

    const fileInputRef = useRef<HTMLInputElement | null>(null)

    const isDefaultPhoto = actualPhoto.includes("defaultProfile.webp")

    const [profilePhoto, setProfilePhoto] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string>(actualPhoto)
    const [removeCurrentPhoto, setRemoveCurrentPhoto] = useState(false)

    const { removePhoto, updatePhoto } = useUpdateProfilePhoto()

    useEffect(() => {
        if (removePhoto.error) toast.error(removePhoto.error)
    }, [removePhoto.error])

    useEffect(() => {
        if (removePhoto.success) {
            toast.success(removePhoto.success, { className: "toast-success" })
            setRemoveCurrentPhoto(true)
            setProfilePhoto(null)
            setPreviewUrl("")
        }
    }, [removePhoto.success])

    useEffect(() => {
        if (updatePhoto.error) toast.error(updatePhoto.error)
    }, [updatePhoto.error])

    useEffect(() => {
        if (updatePhoto.success) {
            toast.success(updatePhoto.success, { className: "toast-success" })
            onClose()
        }
    }, [updatePhoto.success, onClose])

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]

        if (file) {
            const url = URL.createObjectURL(file)

            setProfilePhoto(file)
            setPreviewUrl(url)
            setRemoveCurrentPhoto(false)
        }
    }

    const handleRemoveNewPhoto = () => {
        if (profilePhoto && previewUrl) {
            URL.revokeObjectURL(previewUrl)
        }

        setProfilePhoto(null)
        setPreviewUrl(actualPhoto)
    }

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center px-5 backdrop-blur-sm bg-black/40 transition-opacity duration-300 
                       ${isOpen ? 'opacity-100' : 'opacity-0'}`}
            onClick={onClose}
        >
            <div className={`relative max-w-2xl w-full bg-white rounded-lg shadow-lg transition-all duration-300 ease-out origin-center 
                ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2"}`} onClick={(e) => e.stopPropagation()}>

                <div className="flex items-center justify-between py-2 px-5 border-b border-[#262626]/25 bg-white rounded-t-xl">
                    <h3 className="text-base lg:text-lg font-semibold">
                        Editar foto de perfil
                    </h3>
                    <button
                        onClick={onClose}
                        className="hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                    >
                        <XMarkIcon className="w-5 h-5 lg:w-6 lg:h-6" />
                    </button>
                </div>

                <div className="p-5">
                    <div className="flex flex-col items-center gap-5">
                        <div className="relative group">
                            <div
                                className="w-24 h-24 lg:w-28 lg:h-28 rounded-full bg-gray-100 ring-2 ring-white shadow-lg flex items-center justify-center overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                {previewUrl ? (
                                    <Image
                                        width={100}
                                        height={100}
                                        src={previewUrl}
                                        alt="Foto de perfil"
                                        unoptimized
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center gap-1">
                                        <CameraIcon className="w-7 h-7 lg:w-8 lg:h-8 text-[#262626]/75" />
                                        <span className="text-xs lg:text-sm text-[#262626]/75">
                                            Subir foto
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div
                                className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <CameraIcon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                            </div>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".jpg, .jpeg, .webp"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </div>

                        <div className="flex flex-col items-center gap-3 w-full">

                            {!isDefaultPhoto && !profilePhoto && !removeCurrentPhoto && (
                                <button onClick={removePhoto.handleRemovePhoto} className={`${deleteButton} py-1.5 px-5 `} disabled={removePhoto.loading}>
                                    <TrashIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                                    {removePhoto.loading ? 'Cargando...' : 'Eliminar foto actual'}
                                </button>
                            )}

                            {profilePhoto && (
                                <button onClick={handleRemoveNewPhoto} className={`${deleteButton} py-1.5 px-5 `}>
                                    <TrashIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                                    Quitar nueva foto
                                </button>
                            )}
                        </div>

                        <p className="text-xs lg:text-sm text-[#262626]/75 text-center">
                            Formatos permitidos: JPG, PNG, WEBP<br />
                            Tamaño máximo: 5MB
                        </p>
                    </div>
                </div>

                {profilePhoto && (
                    <div className="px-5 pb-5 bg-white rounded-b-xl flex justify-center gap-3">
                        <button onClick={onClose} className={`${secondaryButton} w-1/2 justify-center`}>
                            Cancelar
                        </button>
                        <button onClick={() => updatePhoto.handleUpdatePhoto(profilePhoto)} className={`${primaryButton} w-1/2 justify-center`} disabled={updatePhoto.loading}>
                            {updatePhoto.loading ? 'Cargando...' : 'Actualizar'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}