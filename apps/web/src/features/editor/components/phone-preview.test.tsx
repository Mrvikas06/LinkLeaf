import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { EditorDraft } from '@/features/editor/types';
import { PhonePreview } from './phone-preview';

const DRAFT: EditorDraft = {
  profile: {
    user_id: 'user-1',
    username: 'ada-lovelace',
    name: 'Ada Lovelace',
    bio: 'Notes on analytical engines.',
    avatar_url: null,
    socials: {},
  },
  page: {
    id: 'page-1',
    theme: 'paper-sage',
    font: 'newsreader',
    corner: 'rounded-lg',
    layout: 'card',
    published: false,
  },
  blocks: [
    {
      id: 'b1',
      type: 'link',
      position: 0,
      visible: true,
      data: { title: 'My Blog', url: 'https://example.com', subtitle: '' },
    },
  ],
};

describe('PhonePreview', () => {
  it('renders live profile and blocks inside the phone frame', () => {
    render(<PhonePreview draft={DRAFT} />);

    expect(screen.getByText('@ada-lovelace')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'My Blog' })).toBeInTheDocument();
  });
});
