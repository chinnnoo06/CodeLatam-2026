import { Link } from "@/lib/I18n/navigation"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { generateProfileSlug } from "@/utils/format"
import { ChevronRightIcon } from "@heroicons/react/24/outline"

type VacancyBreadcrumbProps = {
    vacancy: {
        isAuthor: Vacancy['isAuthor']
        company: Vacancy['company'],
        tittle: Vacancy['title']
    }
}

export const VacancyBreadcrumb = ({ vacancy }: VacancyBreadcrumbProps) => {
    return (
        <nav className="flex items-center gap-1.5 text-xs lg:text-sm text-[#262626] mb-5 select-none">
            <Link href="/home" className="hover:text-[#F2A922] transition-colors">Inicio</Link>
            <ChevronRightIcon className="w-3 h-3" />
            <Link className="hover:text-[#F2A922] transition-colors truncate"
                href={`/${vacancy.isAuthor ? 'my-profile' : `profile/${generateProfileSlug(vacancy.company.user.userName, vacancy.company.user.publicId)}`}`}
            >
                {vacancy.company.user.userName}
            </Link>
            <ChevronRightIcon className="w-3 h-3" />
            <span className="text-[#262626]/75 truncate">{vacancy.tittle}</span>
        </nav>
    )
}
