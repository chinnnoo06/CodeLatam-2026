"use client"

import { StepOneForm } from './StepOneForm'
import { StepTwoForm } from './StepTwoForm'
import { StepThreeForm } from './StepThreeForm'
import { RegisterSteps } from '../RegisterSteps'
import { primaryButton, secondaryButton } from '@/utils/styles/button'
import { useEffect } from 'react'
import { createCandidateAccount } from '@/actions/auth/create-candidate-account.action'
import { toast } from 'react-toastify'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { useRegisterCandidateFormStore } from '@/stores/registerCandidateFormStore'
import { CatalogCandidateFormResponse } from '@/schemas/catalog/catalog.response.schema'
import { Step1FormCandidateSchema, Step2FormCandidateSchema, Step3FormCandidateSchema } from '@/schemas/auth/candidate-register.schema'

export const HandleCreateCandidateAccount = ({ catalogForm }: { catalogForm: CatalogCandidateFormResponse }) => {
    const {
        stepFormCandidate,
        nextStepCandidate,
        previousStepCandidate,
        draftCandidate,
        setErrorsCandidate,
        clearErrorsCandidate,
        clearRegisterCandidate
    } = useRegisterCandidateFormStore()
    const { loading, startLoading, stopLoading } = useFormStatus();

    useEffect(() => {
        return () => clearRegisterCandidate()
    }, [clearRegisterCandidate])

    const handleNext = async () => {

        if (stepFormCandidate === 1) {
            const dataToValidate = {
                name: draftCandidate.name ?? "",
                surname: draftCandidate.surname ?? "",
                userName: draftCandidate.userName ?? "",
                aboutMe: draftCandidate.aboutMe ?? "",
                email: draftCandidate.email ?? "",
                password: draftCandidate.password ?? "",
                confirmPassword: draftCandidate.confirmPassword ?? "",
                dateOfBirth: draftCandidate.dateOfBirth ?? "",
                stateId: draftCandidate.stateId ?? "",
                address: draftCandidate.address ?? "",
                sexId: draftCandidate.sexId ?? "",
                githubUrl: draftCandidate.githubUrl || undefined,
                portfolioUrl: draftCandidate.portfolioUrl || undefined,
                profilePhoto: draftCandidate.profilePhoto ?? undefined,
            }

            const result = Step1FormCandidateSchema.safeParse(dataToValidate)

            if (!result.success) {
                const errors: Record<string, string> = {}
                result.error.issues.forEach(e => errors[e.path[0] as string] = e.message)

                setErrorsCandidate(errors)
                return
            }
            clearErrorsCandidate()
            nextStepCandidate()

            return
        }

        if (stepFormCandidate === 2) {
            const dataToValidate = {
                universityId: draftCandidate.universityId ?? "",
                timeToCompleteStudies: draftCandidate.timeToCompleteStudies ?? "",
                workingMethodId: draftCandidate.workingMethodId ?? "",
                workdayTypeId: draftCandidate.workdayTypeId ?? "",
                cv: draftCandidate.cv ?? null,
            };

            const result = Step2FormCandidateSchema.safeParse(dataToValidate);

            if (!result.success) {
                const errors: Record<string, string> = {}
                result.error.issues.forEach(e => errors[e.path[0] as string] = e.message)

                setErrorsCandidate(errors)
                return;
            }

            clearErrorsCandidate();
            nextStepCandidate()

            return
        }

        if (stepFormCandidate === 3) {
            startLoading()

            const result = Step3FormCandidateSchema.safeParse({
                technologiesSkills: draftCandidate.technologiesSkills ?? [],
            })

            if (!result.success) {
                const errors: Record<string, string> = {}
                result.error.issues.forEach(e => errors[e.path[0] as string] = e.message)

                setErrorsCandidate(errors)
                stopLoading()
                return
            }

            clearErrorsCandidate()

            const res = await createCandidateAccount(draftCandidate)

            stopLoading()

            if (Object.keys(res.fieldErrors).length > 0) {
                setErrorsCandidate(res.fieldErrors)
                return
            }

            if (res.error) {
                toast.error(res.error)
                return
            }
        }
    }

    return (
        <>
            <RegisterSteps currentStep={stepFormCandidate} steps={["Datos", "Estudios", "Skills"]} />

            {stepFormCandidate === 1 && <StepOneForm sexes={catalogForm.sexes} states={catalogForm.states} />}
            {stepFormCandidate === 2 && <StepTwoForm universities={catalogForm.universities} workingMethods={catalogForm.workingMethods} workdayTypes={catalogForm.workdayTypes} />}
            {stepFormCandidate === 3 && <StepThreeForm />}

            <div className="flex justify-between pt-5">
                {stepFormCandidate > 1 && (
                    <button className={primaryButton} onClick={previousStepCandidate}>
                        Anterior
                    </button>
                )}
                <button className={secondaryButton} onClick={handleNext} disabled={loading}>
                    {loading ? 'Cargando...' : stepFormCandidate === 3 ? 'Enviar' : 'Siguiente'}
                </button>
            </div>
        </>
    )
}
