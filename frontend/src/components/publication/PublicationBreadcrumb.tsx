import { Link } from "@/lib/I18n/navigation"
import { Publication } from "@/schemas/publication/publication.schema"
import { generateProfileSlug } from "@/utils/format"
import { ChevronRightIcon } from "@heroicons/react/24/outline"

type PublicationBreadcrumbProps = {
    publication: {
        isAuthor: Publication['isAuthor']
        user: Publication['user']
    }
}

export const PublicationBreadcrumb = ({ publication }: PublicationBreadcrumbProps) => {
    return (
        <nav className="flex items-center gap-1.5 text-xs lg:text-sm text-[#262626] mb-5 select-none">
            <Link href="/home" className="hover:text-[#F2A922] transition-colors">Inicio</Link>
            <ChevronRightIcon className="w-3 h-3" />
            <Link className="hover:text-[#F2A922] transition-colors truncate"
                href={`/${publication.isAuthor ? 'my-profile' : `profile/${generateProfileSlug(publication.user.userName, publication.user.publicId)}`}`}
            >
                {publication.user.userName}
            </Link>
            <ChevronRightIcon className="w-3 h-3" />
            <span className="text-[#262626]/75 truncate">Publicaciones</span>
        </nav>
    )
}
