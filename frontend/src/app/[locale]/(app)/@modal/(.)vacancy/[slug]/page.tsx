import { VacancyClientPageWrapper } from '@/components/vacancy/VacancyClientPageWrapper';
import { notFound } from 'next/navigation';

type VacancyPageModalProps = {
  params: Promise<{ slug: string }>
}

export default async function VacancyPageModal({ params }: VacancyPageModalProps) {
  const { slug } = await params;

  const parts = slug.split("--");

  if (parts.length !== 2) {
    notFound();
  }

  const titleFromUrl = parts[0];
  const publicId = parts[1];

  return <VacancyClientPageWrapper titleFromUrl={titleFromUrl} publicId={publicId} variant="modal" />
}
