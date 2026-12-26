import { OnboardingFlow } from '@/features/auth/components/onboarding-flow';
import { requireUser } from '@/features/auth/server';

export default async function OnboardingPage() {
  const user = await requireUser();

  return (
    <main className="container-editorial py-12">
      <OnboardingFlow defaultEmail={user.email} />
    </main>
  );
}
