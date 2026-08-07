import { ContentTabs } from '@/components/ui/ContentTabs'
import { MyAppliedVacancies } from '@/components/my-jobs/MyAppliedVacancies'
import { Link } from '@/lib/I18n/navigation'
import { applicationStatusTabLabels } from '@/utils/applicationStatus'
import { fifthButton } from '@/utils/styles/button'
import { surface } from '@/utils/styles/surface'
import { ArrowRightIcon, CheckCircleIcon, DocumentArrowUpIcon, EyeIcon, Squares2X2Icon, XCircleIcon } from '@heroicons/react/24/outline'

export default function VacancyApplicationsPage() {
  return (
    <div className="flex flex-col my-5 px-5">
      <div className={`${surface} p-5`}>
        <div className='flex flex-col lg:flex-row lg:justify-between lg:items-end gap-5 mb-5 '>
          <div className="flex flex-col gap-2 ">
            <h2 className="text-[#262626] font-bold leading-tight text-xl lg:text-2xl relative inline-block">
              Mis Postulaciones
            </h2>

            <p className="text-sm lg:text-base text-[#262626]/75">
              Consulta el estado de tus postulaciones y da seguimiento a tus procesos de selección.
            </p>
          </div>

          <div>
            <Link href="/my-jobs/favorites" className={fifthButton}>
              Empleos Favoritos
              <ArrowRightIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <ContentTabs
          defaultTab="withoutFilter"
          queryKey="status"
          navigateMode="client"
          tabs={[
            {
              key: "withoutFilter",
              label: "VER TODAS",
              icon: <Squares2X2Icon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
              href: "/my-jobs/applications"
            },
            {
              key: "applied",
              label: applicationStatusTabLabels.applied,
              icon: < DocumentArrowUpIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />
            },
            {
              key: "reviewing",
              label: applicationStatusTabLabels.reviewing,
              icon: <EyeIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />
            },
            {
              key: "accepted",
              label: applicationStatusTabLabels.accepted,
              icon: <CheckCircleIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />
            },
            {
              key: "rejected",
              label: applicationStatusTabLabels.rejected,
              icon: <XCircleIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />
            }
          ]}
        />
      </div>

      <MyAppliedVacancies />
    </div>
  )
}
