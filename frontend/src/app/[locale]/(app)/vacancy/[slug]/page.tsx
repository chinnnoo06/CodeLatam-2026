import { VacancyClientPageWrapper } from '@/components/vacancy/VacancyClientPageWrapper';
import { notFound } from 'next/navigation';

type VacancyPageProps = {
  params: Promise<{ slug: string }>
}

export default async function VacancyPage({ params }: VacancyPageProps) {
 const { slug } = await params;

  const [titleFromUrl, publicId] = slug.split("--");

  if (!titleFromUrl || !publicId) {
    notFound();
  }

  return <VacancyClientPageWrapper titleFromUrl={titleFromUrl} publicId={publicId} variant="page" />
}
