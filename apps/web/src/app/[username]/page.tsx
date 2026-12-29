import { notFound } from 'next/navigation';
import { PublicProfileView } from '@/features/public/components/public-profile-view';
import { getPublicPageByUsername } from '@/features/public/loader';

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const data = await getPublicPageByUsername(username);

  if (!data) {
    notFound();
  }

  return <PublicProfileView data={data} />;
}
