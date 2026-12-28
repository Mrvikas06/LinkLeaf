'use client';

import { Card, Input } from '@/components/ui';
import { SOCIAL_PLATFORMS } from '@/features/editor/socials-schema';
import { safeLinkSchema } from '@/lib/validation';

export interface SocialsFormProps {
  socials: Record<string, string>;
  onChange: (next: Record<string, string>) => void;
}

/**
 * Editor form for configuring social icon links.
 */
export function SocialsForm({ socials, onChange }: SocialsFormProps) {
  return (
    <Card>
      <h2 className="text-h3">Social icons</h2>
      <p className="text-small mt-1 text-[var(--color-text-muted)]">
        Displayed as compact icon pills beneath your bio.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {SOCIAL_PLATFORMS.map((platform) => {
          const value = socials[platform.key] ?? '';
          const parsed = value.trim() ? safeLinkSchema.safeParse(value) : null;
          const error =
            parsed && !parsed.success
              ? (parsed.error.issues[0]?.message ?? 'Invalid URL')
              : undefined;

          return (
            <Input
              key={platform.key}
              label={platform.label}
              placeholder={platform.placeholder}
              value={value}
              error={error}
              onChange={(e) => onChange({ ...socials, [platform.key]: e.target.value })}
            />
          );
        })}
      </div>
    </Card>
  );
}
