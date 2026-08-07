import { ContentTabs } from "@/components/ui/ContentTabs"
import { MyVacancies } from "@/components/my-vacancies/MyVacancies"
import { verifySession } from "@/services/server/auth/dal"
import { surface } from "@/utils/styles/surface"
import { CheckCircleIcon, NoSymbolIcon, PlusIcon, Squares2X2Icon } from "@heroicons/react/24/outline"

export default async function MyVacanciesPage() {
  const { profile } = await verifySession("company")

  return (
    <div className="flex flex-col my-5 px-5">
      <div className={`${surface} p-5`}>
        <div className="flex flex-col gap-2 mb-5">
          <h2 className="text-[#262626] font-bold leading-tight text-xl lg:text-2xl relative inline-block">
            Mis Vacantes
          </h2>

          <p className="text-sm lg:text-base text-[#262626]/75">
            Gestiona y administra las vacantes publicadas por tu empresa.
          </p>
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
              href: "/my-vacancies"
            },
            {
              key: "active",
              label: "VER ACTIVAS",
              icon: <CheckCircleIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />
            },
            {
              key: "inactive",
              label: "VER INACTIVAS",
              icon: <NoSymbolIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
            },
            {
              key: "newVacancy",
              label: "NUEVA VACANTE",
              icon: <PlusIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
              href: "/vacancy/new"
            }
          ]}
        />
      </div>

      <MyVacancies publicId={profile.user.publicId}/>
    </div>
  )
}
