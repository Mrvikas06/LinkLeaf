import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { EditorDraft } from '@/features/editor/types';
import { EditorShell } from './editor-shell';

const MOCK_DRAFT: EditorDraft = {
  profile: {
    user_id: 'user-1',
    username: 'ada-lovelace',
    name: 'Ada Lovelace',
    bio: 'Notes on machines.',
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
  blocks: [],
};

describe('EditorShell', () => {
  it('switches mobile Edit and Preview tabs and shows save status', () => {
    render(<EditorShell initialDraft={MOCK_DRAFT} saveStatus="saving" />);

    expect(screen.getByRole('status')).toHaveTextContent('Saving draft…');

    const editTab = screen.getByRole('tab', { name: 'Edit' });
    const previewTab = screen.getByRole('tab', { name: 'Preview' });

    expect(editTab).toHaveAttribute('aria-selected', 'true');
    expect(previewTab).toHaveAttribute('aria-selected', 'false');

    fireEvent.click(previewTab);
    expect(previewTab).toHaveAttribute('aria-selected', 'true');
    expect(editTab).toHaveAttribute('aria-selected', 'false');
  });
});
