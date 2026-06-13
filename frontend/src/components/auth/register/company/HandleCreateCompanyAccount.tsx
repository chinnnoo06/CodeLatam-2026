"use client"

import { primaryButton, secondaryButton } from '@/utils/styles/button'
import { useEffect } from 'react'
import { StepOneForm } from './StepOneForm'
import { StepTwoForm } from './StepTwoForm'
import { toast } from 'react-toastify'
import { createCompanyAccount } from '@/actions/auth/create-company-account.action'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { useRegisterCompanyFormStore } from '@/stores/registerCompanyFormStore'
import { CatalogCompanyFormResponse } from '@/schemas/catalog/catalog.response.schema'
import { Step1FormCompanySchema, Step2FormCompanySchema } from '@/schemas/auth/company-register.schema'

export const HandleCreateComapanyAccount = ({ catalogForm }: { catalogForm: CatalogCompanyFormResponse }) => {
    const {
        stepFormCompany,
        nextStepCompany,
        previousStepCompany,
        draftCompany,
        setErrorsCompany,
        clearErrorsCompany,
        clearRegisterCompany
    } = useRegisterCompanyFormStore()
    const { loading, startLoading, stopLoading } = useFormStatus();

    useEffect(() => {
        return () => clearRegisterCompany()
    }, [clearRegisterCompany])

    const handleNext = async () => {

        if (stepFormCompany === 1) {
            const dataToValidate = {
                name: draftCompany.name ?? "",
                userName: draftCompany.userName ?? "",
                description: draftCompany.description ?? "",
                email: draftCompany.email ?? "",
                password: draftCompany.password ?? "",
                confirmPassword: draftCompany.confirmPassword ?? "",
                creationDate: draftCompany.creationDate ?? "",
                sectorId: draftCompany.sectorId ?? "",
                companySizeId: draftCompany.companySizeId ?? "",
                webSiteUrl: draftCompany.webSiteUrl || undefined,
                profilePhoto: draftCompany.profilePhoto ?? undefined,
            }

            const result = Step1FormCompanySchema.safeParse(dataToValidate)

            if (!result.success) {
                const errors: Record<string, string> = {}

                result.error.issues.forEach(e => errors[e.path[0] as string] = e.message)

                setErrorsCompany(errors)
                return
            }
            clearErrorsCompany()
            nextStepCompany()

            return
        }

        if (stepFormCompany === 2) {
            startLoading()

            const dataToValidate = {
                rfc: draftCompany.rfc ?? "",
                proofOfTaxStatus: draftCompany.proofOfTaxStatus ?? null,
            }

            const result = Step2FormCompanySchema.safeParse(dataToValidate)

            if (!result.success) {
                const errors: Record<string, string> = {}

                result.error.issues.forEach(e => errors[e.path[0] as string] = e.message)

                setErrorsCompany(errors)
                stopLoading()
                return
            }

            clearErrorsCompany()

            const res = await createCompanyAccount(draftCompany)

            stopLoading()

            if (Object.keys(res.fieldErrors).length > 0) {
                setErrorsCompany(res.fieldErrors)
                return
            }

            if (res.error) {
                toast.error(res.error)
                return
            }
        }
    }

    return (
        <div className='rounded-lg border border-[#262626]/25'>
            <div className='p-4'>
                {stepFormCompany === 1 && <StepOneForm sectors={catalogForm.sectors} companySizes={catalogForm.companySizes} />}
                {stepFormCompany === 2 && <StepTwoForm />}

            </div>

            <div className="flex justify-between p-4 border-t border-[#262626]/25">
                {stepFormCompany > 1 && (
                    <button className={primaryButton} onClick={previousStepCompany}>
                        Anterior
                    </button>
                )}
                <button className={secondaryButton} onClick={handleNext} disabled={loading}>
                    {loading ? 'Cargando...' : stepFormCompany === 2 ? 'Enviar' : 'Siguiente'}
                </button>
            </div>
        </div>
    )
}
