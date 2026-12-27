import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { EditorBlock, EditorPageSettings, EditorProfile } from '@/features/editor/types';
import { PageRenderer } from './page-renderer';

const PROFILE: EditorProfile = {
  user_id: 'user-1',
  username: 'ada-lovelace',
  name: 'Ada Lovelace',
  bio: 'Notes on analytical engines.',
  avatar_url: null,
  socials: {},
};

const PAGE: EditorPageSettings = {
  id: 'page-1',
  theme: 'paper-sage',
  font: 'newsreader',
  corner: 'rounded-lg',
  layout: 'card',
  published: true,
};

const BLOCKS: EditorBlock[] = [
  {
    id: 'b1',
    type: 'link',
    position: 0,
    visible: true,
    data: { title: 'Visible Essay', url: 'https://example.com/essay', subtitle: '' },
  },
  {
    id: 'b2',
    type: 'link',
    position: 1,
    visible: false,
    data: { title: 'Hidden Draft', url: 'https://example.com/hidden', subtitle: '' },
  },
];

describe('PageRenderer', () => {
  it('renders profile and visible blocks while skipping hidden blocks', () => {
    render(<PageRenderer profile={PROFILE} page={PAGE} blocks={BLOCKS} />);

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Visible Essay' })).toHaveAttribute(
      'href',
      'https://example.com/essay',
    );
    expect(screen.queryByText('Hidden Draft')).not.toBeInTheDocument();
  });
});
