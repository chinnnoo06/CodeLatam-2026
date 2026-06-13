import { primaryButton, secondaryButton } from "@/utils/styles/button"
import { useEffect } from "react"
import { StepOneForm } from "./StepOneForm"
import { StepTwoForm } from "./StepTwoForm"
import { toast } from "react-toastify"
import { ConfirmationModal } from "@/components/ui/ConfirmationModal"
import { useAddVacancyForm } from "@/hooks/vacancy/useAddVacancyForm"
import { useVacancy } from "@/hooks/vacancy/useVacancy"
import { CatalogVacancyFormResponse } from "@/schemas/catalog/catalog.response.schema"

type HandleAddVacancyFormProps = {
  publicId: string,
  isModal?: boolean
  onCloseModal?: () => void
  catalogForm: CatalogVacancyFormResponse
}

export const HandleAddVacancyForm = ({ publicId, isModal = false, onCloseModal, catalogForm }: HandleAddVacancyFormProps) => {
  const { stepFormVacancy, draftVacancy, showConfirmModal, setShowConfirmModal, handleNext, previousStepVacancy, clearRegisterVacancy, setErrorsVacancy } = useAddVacancyForm()
  const { addVacancy } = useVacancy({ publicId })

  useEffect(() => {
    if (addVacancy.error) {
      toast.error(addVacancy.error)
      setShowConfirmModal(false)
    }

    if (addVacancy.success) {
      toast.success(addVacancy.success, {
        className: "toast-success"
      })

      setShowConfirmModal(false)

      if (onCloseModal) {
        onCloseModal()
      }
    }
  }, [addVacancy.error, addVacancy.success, onCloseModal])

  useEffect(() => {
    return () => clearRegisterVacancy()
  }, [clearRegisterVacancy])

  const handleSubmitVacancy = async () => {
    const res = await addVacancy.handleAddVacancy(draftVacancy)

    if (!res) return

    if (Object.keys(res.fieldErrors).length > 0) {
      setErrorsVacancy(res.fieldErrors)
      setShowConfirmModal(false)
    }
  }

  return (
    <>
      <div className={`mx-auto flex flex-col w-full bg-[#f4f1f1] rounded-lg h-full 
                    ${isModal ? 'shadow-lg md:h-[80vh]' : 'border border-[#262626]/25'}`}
      >
        {isModal && (
          <div className="hidden md:flex items-center justify-center py-2 bg-[#f4f1f1] rounded-t-lg border-b border-[#262626]/25 shrink-0">
            <h3 className="text-base lg:text-lg font-semibold">
              Crear Vacante
            </h3>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4">
          {stepFormVacancy === 1 && <StepOneForm states={catalogForm.states} workingMethods={catalogForm.workingMethods} workdayTypes={catalogForm.workdayTypes} />}
          {stepFormVacancy === 2 && <StepTwoForm />}
        </div>

        <div className="flex justify-between p-4 border-t border-[#262626]/25">
          {stepFormVacancy > 1 && (
            <button className={primaryButton} onClick={previousStepVacancy}>
              Anterior
            </button>
          )}
          <button className={secondaryButton} onClick={handleNext} disabled={addVacancy.loading}>
            {addVacancy.loading ? 'Cargando...' : stepFormVacancy === 2 ? 'Enviar' : 'Siguiente'}
          </button>
        </div>
      </div>

      {showConfirmModal && (
        <ConfirmationModal
          title="Crear Vacante"
          description="¿Estás seguro de publicar esta vacante? Una vez publicada, no podrás modificar la información principal de la vacante, únicamente la fecha límite y su estatus. Además, solo podrás eliminarla si aún no tiene postulados. Cada vacante publicada se considera un proceso de contratación independiente."
          onClose={() => setShowConfirmModal(false)}
          onConfirm={handleSubmitVacancy}
          confirmText="Publicar"
          cancelText="Cancelar"
          loading={addVacancy.loading}
          overModal={isModal}
        />
      )}
    </>

  )
}
