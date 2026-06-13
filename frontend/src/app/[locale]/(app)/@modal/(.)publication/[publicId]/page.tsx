import { PublicationClientPageWrapper } from "@/components/publication/PublicationClientPageWrapper";

type PublicationPageModalProps = {
    params: Promise<{ publicId: string }>
}

export default async function PublicationPageModal({ params }: PublicationPageModalProps) {
    const { publicId } = await params;

    return <PublicationClientPageWrapper publicId={publicId} variant="modal" />
}