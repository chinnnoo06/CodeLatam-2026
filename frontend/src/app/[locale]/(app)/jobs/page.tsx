import { RecommendedVacancies } from "@/components/jobs/RecommendedVacancies";
import { Link } from "@/lib/I18n/navigation";
import { verifySession } from "@/services/server/auth/dal";
import { fifthButton } from "@/utils/styles/button";
import { surface } from "@/utils/styles/surface";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default async function JobsPage() {
    const session = await verifySession("candidate")

    return (
        <div className="flex flex-col my-5 px-5 ">
            <div className={`flex flex-col lg:flex-row lg:justify-between lg:items-end gap-5 mb-5 p-5 ${surface}`}>
                <div className="flex flex-col gap-2">
                    <h2 className="text-[#262626] font-bold leading-tight text-xl lg:text-2xl relative inline-block">
                        Recomendaciones de Empleo
                    </h2>

                    <p className="text-sm lg:text-base text-[#262626]/75">
                        Vacantes seleccionadas para ti. ¿Buscas algo más específico? Prueba la búsqueda personalizada.
                    </p>
                </div>

                <div>
                    <Link href="/jobs/search" className={fifthButton}>
                        Busqueda
                        <ArrowRightIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>

            <RecommendedVacancies name={session.profile.name}/>
        </div>
    )
}