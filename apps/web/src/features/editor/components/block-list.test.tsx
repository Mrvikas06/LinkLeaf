import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { EditorBlock } from '@/features/editor/types';
import { BlockList } from './block-list';

const BLOCKS: EditorBlock[] = [
  {
    id: 'b1',
    type: 'link',
    position: 0,
    visible: true,
    data: { title: 'First', url: 'https://example.com/1', subtitle: '' },
  },
  {
    id: 'b2',
    type: 'link',
    position: 1,
    visible: true,
    data: { title: 'Second', url: 'https://example.com/2', subtitle: '' },
  },
];

describe('BlockList sorting, hide, and delete', () => {
  it('supports keyboard move up/down and disables boundary buttons', () => {
    const onChange = vi.fn();
    render(<BlockList blocks={BLOCKS} onChange={onChange} />);

    expect(screen.getByRole('button', { name: 'Move block 1 up' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Move block 2 down' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Move block 1 down' }));
    expect(onChange).toHaveBeenCalledWith([
      { ...BLOCKS[1], position: 0 },
      { ...BLOCKS[0], position: 1 },
    ]);
  });

  it('toggles visibility and deletes blocks with callback', () => {
    const onChange = vi.fn();
    const onDeleteBlock = vi.fn();
    render(<BlockList blocks={BLOCKS} onChange={onChange} onDeleteBlock={onDeleteBlock} />);

    fireEvent.click(screen.getByRole('button', { name: 'Hide block 1' }));
    expect(onChange).toHaveBeenCalledWith([{ ...BLOCKS[0], visible: false }, BLOCKS[1]]);

    fireEvent.click(screen.getByRole('button', { name: 'Delete block 1' }));
    expect(onDeleteBlock).toHaveBeenCalledWith(BLOCKS[0], 0);
  });
});
