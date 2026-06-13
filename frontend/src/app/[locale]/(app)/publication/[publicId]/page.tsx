import { PublicationClientPageWrapper } from "@/components/publication/PublicationClientPageWrapper";

type PublicationPageProps = {
    params: Promise<{ publicId: string }>
}

export default async function PublicationPage({ params }: PublicationPageProps) {
    const { publicId } = await params;

    return (
        <PublicationClientPageWrapper publicId={publicId} variant="page" />
    )
}