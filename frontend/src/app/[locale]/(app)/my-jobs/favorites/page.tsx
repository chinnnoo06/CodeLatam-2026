import { MyFavoriteVacancies } from '@/components/my-jobs/MyFavoriteVacancies'
import { fifthButton } from '@/utils/styles/button'
import { surface } from '@/utils/styles/surface'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { Link } from '@/lib/I18n/navigation'

export default async function FavoritesVacanciesPage() {
    return (
        <div className="flex flex-col my-5 px-5">
            <div className={`flex flex-col lg:flex-row lg:justify-between lg:items-end gap-5 mb-5 p-5 ${surface}`}>
                <div className="flex flex-col gap-2">
                    <h2 className="text-[#262626] font-bold leading-tight text-xl lg:text-2xl relative inline-block">
                        Mis Empleos Favoritos
                    </h2>

                    <p className="text-sm lg:text-base text-[#262626]/75">
                        Guarda y consulta los empleos que más te interesan para postularte cuando quieras.
                    </p>
                </div>

                <div>
                    <Link href="/my-jobs/applications" className={fifthButton}>
                        Empleos Favoritos
                        <ArrowRightIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>

            <MyFavoriteVacancies />
        </div>
    )
}
