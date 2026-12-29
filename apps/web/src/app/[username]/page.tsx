import { notFound } from 'next/navigation';
import { getCachedPublicPage } from '@/features/public/cache';
import { PublicProfileView } from '@/features/public/components/public-profile-view';

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const data = await getCachedPublicPage(username);

  if (!data) {
    notFound();
  }

  return <PublicProfileView data={data} />;
}
