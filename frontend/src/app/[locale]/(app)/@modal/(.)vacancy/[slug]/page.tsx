import { VacancyClientPageWrapper } from '@/components/vacancy/VacancyClientPageWrapper';
import { notFound } from 'next/navigation';

type VacancyPageModalProps = {
  params: Promise<{ slug: string }>
}

export default async function VacancyPageModal({ params }: VacancyPageModalProps) {
  const { slug } = await params;

  const [titleFromUrl, publicId] = slug.split("--");

  if (!titleFromUrl || !publicId) {
    notFound();
  }

  return <VacancyClientPageWrapper titleFromUrl={titleFromUrl} publicId={publicId} variant="modal" />
}
