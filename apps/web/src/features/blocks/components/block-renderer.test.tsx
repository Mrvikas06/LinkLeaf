import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BlockRenderer } from './block-renderer';

describe('BlockRenderer', () => {
  it('renders rich block types when visible and hides invisible blocks', () => {
    render(
      <>
        <BlockRenderer
          block={{
            id: '1',
            type: 'visual_card',
            position: 0,
            visible: true,
            data: { title: 'Essay', url: 'https://example.com', subtitle: 'Read', imageUrl: '' },
          }}
        />
        <BlockRenderer
          block={{
            id: '2',
            type: 'offer',
            position: 1,
            visible: true,
            data: { title: 'Workshop', badge: 'FREE', url: 'https://example.com/ws' },
          }}
        />
        <BlockRenderer
          block={{
            id: '3',
            type: 'link',
            position: 2,
            visible: false,
            data: { title: 'Hidden', url: 'https://example.com/hidden' },
          }}
        />
      </>,
    );

    expect(screen.getByText('Essay')).toBeInTheDocument();
    expect(screen.getByText('Workshop')).toBeInTheDocument();
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
  });
});
