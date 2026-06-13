import { ContentTabs } from "@/components/ui/ContentTabs"
import { MyVacancies } from "@/components/vacancy/content/MyVacancies"
import { SimpleStatus } from "@/schemas/enums/status.schema"
import { verifySession } from "@/services/server/auth/dal"
import { CheckCircleIcon, NoSymbolIcon, PlusIcon, Squares2X2Icon } from "@heroicons/react/24/outline"

export default async function MyVacanciesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { profile } = await verifySession("company")

  const { status: rawStatus } = await searchParams

  const status: SimpleStatus | undefined =
    rawStatus === "active" || rawStatus === "inactive"
      ? rawStatus
      : undefined

  return (
    <div className="flex flex-col my-10 px-4">
      <div className="flex flex-col gap-2 mb-6">
        <h2 className="text-[#262626] font-bold leading-tight text-3xl lg:text-4xl relative inline-block">
          Mis Vacantes
        </h2>

        <p className="text-sm lg:text-base text-[#262626]/75">
          Gestiona y administra las vacantes publicadas por tu empresa.
        </p>
      </div>

      <ContentTabs
        defaultTab="withoutFilter"
        queryKey="status"
        tabs={[
          {
            key: "withoutFilter",
            label: "VER TODAS",
            icon: <Squares2X2Icon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />,
            href: "/my-vacancies"
          },
          {
            key: "active",
            label: "VER ACTIVAS",
            icon: <CheckCircleIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
          },
          {
            key: "inactive",
            label: "VER INACTIVAS",
            icon: <NoSymbolIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />,
          },
          {
            key: "newVacancy",
            label: "NUEVA VACANTE",
            icon: <PlusIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />,
            href: "/vacancy/new"
          }
        ]}
      />

      <MyVacancies publicId={profile.user.publicId} status={status} />
    </div>
  )
}
