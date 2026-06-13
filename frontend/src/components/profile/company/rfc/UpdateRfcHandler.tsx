"use client"

import { useState } from "react"
import { primaryButton } from "@/utils/styles/button"
import { UpdateRfcForm } from "@/components/profile/company/rfc/UpdateRfcForm"
import { input, label } from "@/utils/styles/form"
import { ModalTrigger } from "@/components/ui/ModalTrigger"
import { ConfirmationModal } from "@/components/ui/ConfirmationModal"
import { getProofOfTaxStatusUrl } from "@/utils/media"
import { Company} from "@/schemas/company/company.schema"

type UpdateRfcHandlerProps = {
    profile: Company
}

export const UpdateRfcHandler = ({ profile }: UpdateRfcHandlerProps) => {
    const [isEditing, setIsEditing] = useState(false)

    return (
        <div className="flex flex-col gap-4">

            {!isEditing && (
                <div className="space-y-5">

                    <div className="form-group">
                        <label className={label}>RFC</label>
                        <input
                            type="text"
                            value={profile.rfc ?? ""}
                            disabled
                            className={`${input} cursor-not-allowed`}
                        />
                    </div>

                    <div className="form-group">
                        <label className={label}>Constancia de situación fiscal</label>

                        <div className="-full px-4 py-3 rounded-lg bg-white border border-[#262626]/30 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#0B1C26] focus:border-[#262626] focus:bg-white transition-all duration-300 text-sm lg:text-base hover:border-[#262626]/80">
                            <a href={getProofOfTaxStatusUrl(profile.proofOfTaxStatus)} target="_blank"
                                className="text-xs sm:text-sm lg:text-base text-[#0B1C26]/75 font-medium hover:text-[#F2A922]"
                            >
                                Ver documento
                            </a>
                        </div>


                    </div>

                    <div className="flex justify-center">
                        <ModalTrigger
                            renderTrigger={(onOpen) => (
                                <button className={primaryButton} onClick={onOpen}>
                                    Solicitar cambio
                                </button>
                            )}
                        >
                            {(onClose, isOpen) => (
                                <ConfirmationModal
                                    title="Confirmar cambio de RFC"
                                    description="Si cambias tu RFC y constancia fiscal, tu empresa deberá pasar por un nuevo proceso de verificación."
                                    isOpen={isOpen}
                                    onClose={onClose}
                                    onConfirm={() => {
                                        setIsEditing(true)
                                        onClose()
                                    }}
                                />
                            )}
                        </ModalTrigger>
                    </div>


                </div>
            )}
            {isEditing && <UpdateRfcForm />}
        </div>
    )
}