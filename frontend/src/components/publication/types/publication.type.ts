import { Publication } from "@/schemas/publication/publication.schema"

export type PublicationProps = {
    publication: Publication,
    onCloseModal?: () => void
    isModal?: boolean
}