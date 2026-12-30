import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VisualCardBlockView } from './view';

describe('VisualCardBlockView', () => {
  it('renders title, subtitle, link, and thumbnail image', () => {
    render(
      <VisualCardBlockView
        data={{
          title: 'Autumn Essay',
          url: 'https://example.com/essay',
          subtitle: 'Notes on quiet software',
          imageUrl: 'https://example.com/cover.png',
        }}
      />,
    );

    const link = screen.getByRole('link', { name: /Autumn Essay/i });
    expect(link).toHaveAttribute('href', 'https://example.com/essay');
    expect(screen.getByText('Notes on quiet software')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Autumn Essay' })).toHaveAttribute(
      'src',
      'https://example.com/cover.png',
    );
  });
});
