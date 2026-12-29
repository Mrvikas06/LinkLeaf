import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCachedPublicPage } from '@/features/public/cache';
import { PublicProfileView } from '@/features/public/components/public-profile-view';
import { buildPublicMetadata } from '@/features/public/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const data = await getCachedPublicPage(username);
  return buildPublicMetadata(username, data);
}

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
