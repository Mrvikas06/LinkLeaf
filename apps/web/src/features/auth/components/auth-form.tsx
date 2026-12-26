'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button, Card, Input, Toast } from '@/components/ui';
import { getAuthErrorMessage } from '@/features/auth/errors';

export interface AuthFormProps {
  mode: 'login' | 'signup';
  initialError?: string;
  nextPath?: string;
}

export function AuthForm({ mode, initialError, nextPath }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(
    initialError ? getAuthErrorMessage(initialError) : null,
  );
  const [success, setSuccess] = React.useState<string | null>(null);

  const isSignup = mode === 'signup';

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = (await response.json()) as { error?: string; next?: string };
      if (!response.ok) {
        setError(data.error ?? 'Authentication failed. Please try again.');
        setLoading(false);
        return;
      }

      setSuccess(isSignup ? 'Account created. Taking you to onboarding…' : 'Signed in.');
      const target =
        nextPath && nextPath.startsWith('/') && !nextPath.startsWith('//')
          ? nextPath
          : (data.next ?? (isSignup ? '/onboarding' : '/editor'));
      router.push(target);
      router.refresh();
    } catch {
      setError('Network error. Please check your connection and try again.');
      setLoading(false);
    }
  }

  return (
    <Card variant="emphasis" className="w-full max-w-md">
      <h1 className="text-h2">{isSignup ? 'Create your Linkleaf' : 'Welcome back'}</h1>
      <p className="text-body mt-2 text-[var(--color-text-muted)]">
        {isSignup
          ? 'Claim your username and publish your page in minutes.'
          : 'Sign in to edit your page, view analytics, and read messages.'}
      </p>

      {error && <Toast variant="error" message={error} className="mt-5" />}
      {success && <Toast variant="success" message={success} className="mt-5" />}

      <form action="/api/auth/google" method="get" className="mt-6">
        <Button variant="secondary" type="submit" disabled={loading} className="w-full">
          Continue with Google
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-[var(--color-border)]" />
        <span className="text-caption text-[var(--color-text-muted)]">or use email</span>
        <div className="h-px flex-1 bg-[var(--color-border)]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
        />
        <div className="space-y-1.5">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            name="password"
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            placeholder={isSignup ? 'At least 8 characters' : 'Your password'}
            hint={isSignup ? 'Minimum 8 characters' : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-pressed={showPassword}
              className="text-caption min-h-[44px] px-2 font-medium text-[var(--color-accent)] underline underline-offset-4 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              {showPassword ? 'Hide password' : 'Show password'}
            </button>
          </div>
        </div>
        <Button type="submit" loading={loading} className="w-full">
          {isSignup ? 'Create account' : 'Sign in'}
        </Button>
      </form>

      <p className="text-small mt-6 text-center text-[var(--color-text-muted)]">
        {isSignup ? 'Already have a Linkleaf? ' : 'New to Linkleaf? '}
        <Link
          href={isSignup ? '/login' : '/signup'}
          className="font-semibold text-[var(--color-accent)] underline underline-offset-4"
        >
          {isSignup ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </Card>
  );
}
