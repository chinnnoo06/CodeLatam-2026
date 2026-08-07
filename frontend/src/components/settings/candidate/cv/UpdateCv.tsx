"use client"

import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { DocumentTextIcon } from '@heroicons/react/24/outline'
import { UploadCvModal } from './UploadCvModal'
import { primaryButton } from '@/utils/styles/button'
import { getCvUrl } from '@/utils/media'
import { SessionCandidate } from '@/schemas/auth/session.type'

export const UpdateCv = ({ cv }: { cv: SessionCandidate['profile']['cv'] }) => {

    return (
        <div className="flex flex-col small:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-3">
                <DocumentTextIcon className={`w-7 h-7 ${cv? 'text-[#262626]' : 'text-[#262626]/50'}`} />

                {cv? (
                    <a
                        href={getCvUrl(cv)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm lg:text-base text-[#262626]/75 font-medium hover:text-[#F2A922]"
                    >
                        Curriculum Vitae
                    </a>
                ) : (
                    <p className="text-xs sm:text-sm lg:text-base text-[#262626]/75">No subido</p>
                )}
            </div>

            <div className="flex items-center">
                <ModalTrigger
                    renderTrigger={(onOpen) => (
                        <button className={primaryButton} onClick={onOpen}>
                            {cv? 'Editar CV' : 'Agregar CV'}
                        </button>
                    )}
                >
                    {(onClose, isOpen) => (
                        <UploadCvModal isOpen={isOpen} onClose={onClose} actualCV={cv} />
                    )}
                </ModalTrigger>
            </div>
        </div>
    )
}