import { PublicationEditPageWrapper } from "@/components/publication/edit/PublicationEditPageWrapper";
import { Publication } from "@/schemas/publication/publication.schema";
import { getPublicationService } from "@/services/server/publication.service";
import { notFound, redirect } from "next/navigation";

type EditPublicationPageProps = {
    params: Promise<{ publicId: string }>
}

export default async function EditPublicationPageModal({ params }: EditPublicationPageProps) {
    const { publicId } = await params;

    let publication: Publication;

    try {
        publication = await getPublicationService(publicId);
    } catch (error) {
        notFound()
    }

    if (!publication.isAuthor) {
        redirect('/my-profile')
    }

    return <PublicationEditPageWrapper publication={publication} variant="modal" />
}