import { EyeIcon, CheckIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema"
import { ApplicationSpan } from "./ApplicationSpan"
import { useVacancyApplication } from "@/hooks/vacancy/application/useVacancyApplication"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { useEffect } from "react"
import { toast } from "react-toastify"

type ApplicationActionsProps = {
  vacancyPublicId: Vacancy['publicId']
  application: {
    id: VacancyApplication['id']
    status: VacancyApplication["status"]
    candidate: VacancyApplication['candidate']
  }
}

export const ApplicationActions = ({ vacancyPublicId, application }: ApplicationActionsProps) => {
  const { handleApplication } = useVacancyApplication({ publicId: vacancyPublicId })

  useEffect(() => {
    if (handleApplication.error) toast.error(handleApplication.error)
    if (handleApplication.success) toast.error(handleApplication.success, { className: "toast-success" })
  }, [handleApplication.error, handleApplication.success])

  return (
    <div className="flex flex-col smallMedium:flex-row items-start smallMedium:items-center gap-2 shrink-0">

      <ApplicationSpan applicationStatus={application.status} />

      {application.status !== "rejected" && application.status !== "accepted" && (
        <div className="flex items-center gap-2 bg-[#262626]/5 rounded-lg border border-[#262626]/5">

          {application.status === "applied" && (
            <button type="button" onClick={() => handleApplication.handleApplicationStatus(application.id, application.status, "reviewing")}
              className="w-full px-4 py-1.5 text-xs lg:text-sm font-medium text-[#262626]/75 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
              title="Marcar como en revisión"
            >
              <EyeIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
              <span>Revisar</span>
            </button>
          )}

          {application.status === "reviewing" && (
            <>
              <button type="button" onClick={() => handleApplication.handleApplicationStatus(application.id, application.status, "accepted")}
                className="px-4 py-1.5 text-xs lg:text-sm font-medium text-[#262626]/75 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
                title="Aceptar postulación"
              >
                <CheckIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                <span>Aceptar</span>
              </button>

              <div className="w-px h-4 bg-[#262626]/25" />

              <button type="button" onClick={() => handleApplication.handleApplicationStatus(application.id, application.status, "rejected")}
                className="px-4 py-1.5 text-[#262626]/75 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 flex items-center justify-center cursor-pointer"
                title="Rechazar postulación"
              >
                <XMarkIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
              </button>
            </>
          )}

        </div>
      )}
    </div>
  )
} 