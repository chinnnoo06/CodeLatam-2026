import { ContentTabs } from '@/components/ui/ContentTabs'
import { MyAppliedVacancies } from '@/components/vacancy/content/MyAppliedVacancies'
import { Link } from '@/lib/I18n/navigation'
import { ApplicationStatus } from '@/schemas/enums/status.schema'
import { applicationStatusTabLabels } from '@/utils/applicationStatus'
import { BookmarkIcon, CheckCircleIcon, DocumentArrowUpIcon, EyeIcon, Squares2X2Icon, XCircleIcon } from '@heroicons/react/24/outline'

export default async function VacancyApplicationsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status: rawStatus } = await searchParams

  const validStatuses: ApplicationStatus[] = [
    "applied",
    "reviewing",
    "accepted",
    "rejected"
  ]

  const status = validStatuses.includes(rawStatus as ApplicationStatus)
    ? (rawStatus as ApplicationStatus)
    : undefined

  return (
    <div className="flex flex-col my-10 px-4">
      <div className='flex flex-col lg:flex-row lg:justify-between gap-4 mb-6'>
        <div className="flex flex-col gap-2 ">
          <h2 className="text-[#262626] font-bold leading-tight text-3xl lg:text-4xl relative inline-block">
            Mis Postulaciones
          </h2>

          <p className="text-sm lg:text-base text-[#262626]/75">
            Consulta el estado de tus postulaciones y da seguimiento a tus procesos de selección.
          </p>
        </div>

        <Link href={'/my-jobs/favorites'} className="inline-flex items-center gap-1.5 text-sm lg:text-base text-[#262626]/75 hover:text-[#F2A922] transition-colors font-medium">
          <BookmarkIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
          Empleos Favoritos
        </Link>
      </div>

      <ContentTabs
        defaultTab="withoutFilter"
        queryKey="status"
        tabs={[
          {
            key: "withoutFilter",
            label: "VER TODAS",
            icon: <Squares2X2Icon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />,
            href: "/my-jobs/applications"
          },
          {
            key: "applied",
            label: applicationStatusTabLabels.applied,
            icon: < DocumentArrowUpIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
          },
          {
            key: "reviewing",
            label: applicationStatusTabLabels.reviewing,
            icon: <EyeIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
          },
          {
            key: "accepted",
            label: applicationStatusTabLabels.accepted,
            icon: <CheckCircleIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
          },
          {
            key: "rejected",
            label: applicationStatusTabLabels.rejected,
            icon: <XCircleIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
          }
        ]}
      />

      <MyAppliedVacancies status={status} />
    </div>
  )
}
