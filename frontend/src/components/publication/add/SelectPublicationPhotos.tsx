import React, { useRef } from 'react'
import { CameraIcon } from '@heroicons/react/24/outline'
import { primaryButton } from '@/utils/styles/button'
import { PublicationImage } from './types/addPublication.type'

type SelectPublicationPhotosProps = {
    publicationImages: PublicationImage[]
    setPulicationImages: React.Dispatch<React.SetStateAction<PublicationImage[]>>
    onNext: () => void
}

export const SelectPublicationPhotos = ({ publicationImages, setPulicationImages, onNext }: SelectPublicationPhotosProps) => {
    const filesInputRef = useRef<HTMLInputElement | null>(null)

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files
        if (!files) return

        const remainingSlots = 5 - publicationImages.length

        const newImages: PublicationImage[] = Array.from(files)
            .slice(0, remainingSlots)
            .map(file => ({
                file,
                preview: URL.createObjectURL(file)
            }))

        setPulicationImages(prev => [...prev, ...newImages])

        event.target.value = ""
    }

    const handleOpenInput = () => {
        if (publicationImages.length >= 5) return
        filesInputRef.current?.click()
    }

    return (
        <div className="flex flex-col items-center justify-center gap-4 w-full px-4">
            <div onClick={handleOpenInput}
                className="flex flex-col items-center justify-center gap-3 w-full h-80  max-w-xl border-2 border-dashed border-[#262626]/20
                                    rounded-lg cursor-pointer transition-all duration-200hover:border-[#262626]hover:bg-[#262626]/5
                                    active:scale-[0.98] group "
            >
                <CameraIcon
                    className=" w-10 h-10 lg:w-14 lg:h-14 text-[#262626]/60 transition-all duration-200group-hover:text-[#262626]
                                group-hover:scale-110 "
                />

                <span className="text-sm lg:text-base text-[#262626]/70 group-hover:text-[#262626]">
                    {publicationImages.length >= 5
                        ? "Límite alcanzado"
                        : "Subir imágenes"}
                </span>

                <span className="text-xs text-[#262626]/50">
                    {publicationImages.length}/5 imágenes
                </span>
            </div>

            <input ref={filesInputRef} type="file" multiple accept=".jpg, .jpeg, .webp"onChange={handleFileChange} className="hidden" />

            <p className="text-xs lg:text-sm text-[#262626]/75 text-center">
                Formatos permitidos: JPG, PNG, WEBP<br />
                Tamaño máximo: 5MB
            </p>

            {publicationImages.length > 0 && (
                <button
                    onClick={onNext}
                    className={`${primaryButton} justify-center`}
                >
                    Siguiente
                </button>
            )}
        </div>
    )
}
