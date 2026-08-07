"use client"

import { useState } from 'react'
import { AddPublication } from './AddPublication'
import { SelectPublicationPhotos } from './SelectPublicationPhotos'
import { PublicationImage } from './types/addPublication.type'

type HandleAddPublicationProps = {
    publicId: string,
    isModal?: boolean
    onCloseModal?: () => void
}

export const HandleAddPublication = ({ publicId, isModal = false, onCloseModal }: HandleAddPublicationProps) => {
    const [publicationImages, setPulicationImages] = useState<PublicationImage[]>([])
    const [step, setStep] = useState<"select" | "form">("select")
    
    return (
        <div className={` mx-auto flex flex-col w-full bg-white rounded-lg
                ${step === "select" ? `${isModal ? 'h-dvh lg:h-[80vh]' : 'h-dvh lg:h-150' }` : `${isModal ? 'h-full  lg:h-[80vh]' : 'h-full  lg:h-150'} `}
                ${isModal ? 'shadow-lg ' : 'shadow-sm'}
            `}
        >
            {isModal && (
                <div className="hidden lg:flex items-center justify-center py-2 bg-[#f4f1f1] rounded-t-lg border-b border-[#262626]/25 shrink-0">
                    <h3 className="text-base lg:text-lg font-semibold">
                        Crear Publicación
                    </h3>
                </div>
            )}

            {step === "select" && (
                <div className="flex-1 flex items-center justify-center overflow-auto">
                    <SelectPublicationPhotos
                        publicationImages={publicationImages}
                        setPulicationImages={setPulicationImages}
                        onNext={() => setStep("form")}
                    />
                </div>
            )}

            {step === "form" && (
                    <AddPublication
                        publicationImages={publicationImages}
                        setPulicationImages={setPulicationImages}
                        onClose={() => setStep("select")}
                        publicId={publicId}
                        onCloseModal={onCloseModal}
                        isModal={isModal}
                    />
            )}
        </div>
    )
}
