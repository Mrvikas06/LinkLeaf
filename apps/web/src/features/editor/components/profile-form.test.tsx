import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { EditorProfile } from '@/features/editor/types';
import { ProfileForm } from './profile-form';

const BASE_PROFILE: EditorProfile = {
  user_id: 'user-1',
  username: 'ada-lovelace',
  name: 'Ada Lovelace',
  bio: 'Notes on machines.',
  avatar_url: null,
  socials: {},
};

describe('ProfileForm', () => {
  it('calls onChange when name or bio is edited and shows validation errors', () => {
    const onChange = vi.fn();
    const { rerender } = render(<ProfileForm profile={BASE_PROFILE} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText('Display name'), { target: { value: 'Ada L.' } });
    expect(onChange).toHaveBeenCalledWith({ ...BASE_PROFILE, name: 'Ada L.' });

    rerender(<ProfileForm profile={{ ...BASE_PROFILE, name: '' }} onChange={onChange} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Display name is required');
  });
});
