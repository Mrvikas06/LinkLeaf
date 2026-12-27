'use client';

import * as React from 'react';
import { Card, Input, Textarea } from '@/components/ui';
import type { EditorProfile } from '@/features/editor/types';

export interface ProfileFormProps {
  profile: EditorProfile;
  onChange: (next: EditorProfile) => void;
  avatarSlot?: React.ReactNode;
}

/**
 * Profile details editor with live character count and inline validation.
 */
export function ProfileForm({ profile, onChange, avatarSlot }: ProfileFormProps) {
  const nameError = profile.name.trim().length === 0 ? 'Display name is required' : undefined;
  const bioError = profile.bio.length > 300 ? 'Bio must be 300 characters or fewer' : undefined;

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-h3">Profile</h2>
          <p className="text-small text-[var(--color-text-muted)]">
            Shown at the top of your Linkleaf page.
          </p>
        </div>
        {avatarSlot}
      </div>

      <div className="mt-6 space-y-4">
        <Input
          label="Display name"
          name="name"
          placeholder="Ada Lovelace"
          value={profile.name}
          error={nameError}
          onChange={(e) => onChange({ ...profile, name: e.target.value })}
        />
        <Textarea
          label="Bio"
          name="bio"
          placeholder="Writer, mathematician, and curious builder."
          hint={`${profile.bio.length}/300 characters`}
          value={profile.bio}
          error={bioError}
          onChange={(e) => onChange({ ...profile, bio: e.target.value })}
        />
      </div>
    </Card>
  );
}
