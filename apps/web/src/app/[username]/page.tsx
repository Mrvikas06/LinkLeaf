export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-3xl font-normal">@{username}</h1>
      <p className="mt-4 text-base leading-relaxed">Public Linkleaf profile.</p>
    </main>
  );
}
