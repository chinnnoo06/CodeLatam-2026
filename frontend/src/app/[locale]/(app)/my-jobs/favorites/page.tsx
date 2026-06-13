import { MyFavoriteVacancies } from '@/components/vacancy/content/MyFavoriteVacancies'
import { BriefcaseIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export default async function FavoritesVacanciesPage() {
    return (
        <div className="flex flex-col my-10 px-4">
            <div className='flex flex-col lg:flex-row lg:justify-between gap-4 mb-6'>
                <div className="flex flex-col gap-2">
                    <h2 className="text-[#262626] font-bold leading-tight text-3xl lg:text-4xl relative inline-block">
                        Mis Empleos Favoritos
                    </h2>

                    <p className="text-sm lg:text-base text-[#262626]/75">
                        Guarda y consulta los empleos que más te interesan para postularte cuando quieras.
                    </p>
                </div>

                <Link href={'/my-jobs/applications'} className="inline-flex items-center gap-1.5 text-sm lg:text-base text-[#262626]/75 hover:text-[#F2A922] transition-colors font-medium">
                    <BriefcaseIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
                    Postulaciones
                </Link>
            </div>

            <MyFavoriteVacancies />
        </div>
    )
}
