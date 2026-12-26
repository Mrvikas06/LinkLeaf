import { AuthForm } from '@/features/auth/components/auth-form';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;

  return (
    <main className="container-editorial flex min-h-screen items-center justify-center py-16">
      <AuthForm mode="login" initialError={error} nextPath={next} />
    </main>
  );
}
