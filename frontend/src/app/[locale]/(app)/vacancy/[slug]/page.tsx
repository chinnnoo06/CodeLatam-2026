import { VacancyClientPageWrapper } from '@/components/vacancy/VacancyClientPageWrapper';
import { notFound } from 'next/navigation';

type VacancyPageProps = {
  params: Promise<{ slug: string }>
}

export default async function VacancyPage({ params }: VacancyPageProps) {
 const { slug } = await params;

  const parts = slug.split("--");

  if (parts.length !== 2) {
    notFound();
  }

  const titleFromUrl = parts[0];
  const publicId = parts[1];

  return <VacancyClientPageWrapper titleFromUrl={titleFromUrl} publicId={publicId} variant="page" />
}
