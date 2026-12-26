'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, Input, Textarea, Toast } from '@/components/ui';
import { ONBOARDING_TEMPLATES } from '@/features/auth/templates';
import { usernameSchema } from '@/features/auth/username';

interface StarterLink {
  title: string;
  url: string;
}

export function OnboardingFlow({ defaultEmail }: { defaultEmail?: string }) {
  const router = useRouter();
  const [step, setStep] = React.useState(1);
  const [username, setUsername] = React.useState('');
  const [usernameStatus, setUsernameStatus] = React.useState<{
    checking: boolean;
    available: boolean | null;
    message?: string;
  }>({ checking: false, available: null });
  const [templateId, setTemplateId] = React.useState<'creator' | 'writer' | 'developer'>('creator');
  const [name, setName] = React.useState('');
  const [bio, setBio] = React.useState('');
  const [links, setLinks] = React.useState<StarterLink[]>([{ title: '', url: '' }]);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  async function handleCheckUsername() {
    setError(null);
    const parsed = usernameSchema.safeParse(username);
    if (!parsed.success) {
      setUsernameStatus({
        checking: false,
        available: false,
        message: parsed.error.issues[0]?.message ?? 'Invalid username',
      });
      return false;
    }

    setUsernameStatus({ checking: true, available: null });
    try {
      const res = await fetch(`/api/username/check?username=${encodeURIComponent(parsed.data)}`);
      const data = (await res.json()) as { available: boolean; reason?: string; username?: string };
      if (!res.ok || !data.available) {
        setUsernameStatus({
          checking: false,
          available: false,
          message: data.reason ?? 'Username is unavailable',
        });
        return false;
      }
      setUsername(data.username ?? parsed.data);
      setUsernameStatus({ checking: false, available: true, message: 'Username is available!' });
      return true;
    } catch {
      setUsernameStatus({
        checking: false,
        available: false,
        message: 'Could not verify username. Please try again.',
      });
      return false;
    }
  }

  async function handleNextFromUsername() {
    const ok = await handleCheckUsername();
    if (ok) setStep(2);
  }

  async function handleSubmit() {
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    const nonEmptyLinks = links.filter((l) => l.title.trim() || l.url.trim());

    try {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          templateId,
          name: name.trim() || username,
          bio,
          links: nonEmptyLinks,
        }),
      });

      const data = (await res.json()) as { error?: string; next?: string };
      if (!res.ok) {
        setError(data.error ?? 'Could not finish onboarding.');
        if (res.status === 409) {
          setStep(1);
        }
        setSubmitting(false);
        return;
      }

      setSuccess('Your Linkleaf page is ready!');
      router.push(data.next ?? '/editor');
      router.refresh();
    } catch {
      setError('Network error while saving. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <Card variant="emphasis" className="mx-auto w-full max-w-2xl">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
        <div>
          <p className="text-caption font-mono text-[var(--color-text-muted)]">Step {step} of 4</p>
          <h1 className="text-h3 mt-1">Set up your Linkleaf</h1>
        </div>
        {defaultEmail && (
          <p className="text-caption text-[var(--color-text-muted)]">{defaultEmail}</p>
        )}
      </div>

      {error && <Toast variant="error" message={error} className="mt-5" />}
      {success && <Toast variant="success" message={success} className="mt-5" />}

      {step === 1 && (
        <div className="mt-6 space-y-4">
          <Input
            label="Claim your username"
            name="username"
            placeholder="ada-lovelace"
            hint="linkleaf.app/your-name — lowercase letters, numbers, and hyphens"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setUsernameStatus({ checking: false, available: null });
            }}
            error={usernameStatus.available === false ? usernameStatus.message : undefined}
          />
          {usernameStatus.available === true && usernameStatus.message && (
            <p className="text-small font-medium text-[var(--color-success)]">
              {usernameStatus.message}
            </p>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              loading={usernameStatus.checking}
              onClick={handleCheckUsername}
            >
              Check availability
            </Button>
            <Button
              type="button"
              loading={usernameStatus.checking}
              onClick={handleNextFromUsername}
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6 space-y-4">
          <p className="text-body text-[var(--color-text-muted)]">
            Pick a starting look. You can customize all 30 themes later.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {ONBOARDING_TEMPLATES.map((tpl) => {
              const selected = templateId === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplateId(tpl.id)}
                  aria-pressed={selected}
                  className={`rounded-[var(--radius-card)] border-2 p-4 text-left transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
                    selected
                      ? 'border-[var(--color-accent)] bg-[var(--color-surface-raised)]'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                  }`}
                >
                  <p className="font-serif text-lg">{tpl.name}</p>
                  <p className="text-caption mt-1 text-[var(--color-text-muted)]">
                    {tpl.description}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="flex justify-between pt-2">
            <Button type="button" variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button type="button" onClick={() => setStep(3)}>
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-6 space-y-4">
          <Input
            label="Display name"
            name="name"
            placeholder="Ada Lovelace"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Textarea
            label="Short bio"
            name="bio"
            placeholder="Writer, mathematician, and curious builder."
            hint="Up to 300 characters"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
          <div className="flex justify-between pt-2">
            <Button type="button" variant="secondary" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button
              type="button"
              onClick={() => {
                if (!name.trim()) {
                  setError('Please enter your display name.');
                  return;
                }
                setError(null);
                setStep(4);
              }}
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="mt-6 space-y-4">
          <p className="text-body text-[var(--color-text-muted)]">
            Add your first links (optional — you can add more in the editor).
          </p>
          {links.map((link, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-[var(--radius-input)] border border-[var(--color-border)] p-4 sm:grid-cols-2"
            >
              <Input
                label={`Link ${index + 1} title`}
                placeholder="My Portfolio"
                value={link.title}
                onChange={(e) => {
                  const next = [...links];
                  next[index] = { ...link, title: e.target.value };
                  setLinks(next);
                }}
              />
              <Input
                label="URL"
                placeholder="https://example.com"
                value={link.url}
                onChange={(e) => {
                  const next = [...links];
                  next[index] = { ...link, url: e.target.value };
                  setLinks(next);
                }}
              />
            </div>
          ))}

          {links.length < 5 && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setLinks([...links, { title: '', url: '' }])}
            >
              + Add another link
            </Button>
          )}

          <div className="flex justify-between pt-2">
            <Button type="button" variant="secondary" onClick={() => setStep(3)}>
              Back
            </Button>
            <Button type="button" loading={submitting} onClick={handleSubmit}>
              Finish &amp; open editor
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
