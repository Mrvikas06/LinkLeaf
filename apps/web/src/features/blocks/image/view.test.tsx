import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImageBlockView } from './view';

describe('ImageBlockView', () => {
  it('renders image, alt text, caption, and optional link', () => {
    render(
      <ImageBlockView
        data={{
          imageUrl: '/api/uploads/media/ceramic.png',
          alt: 'Handmade ceramic bowl',
          caption: 'Kiln batch 12',
          linkUrl: 'https://example.com/shop',
        }}
      />,
    );

    expect(screen.getByRole('img', { name: 'Handmade ceramic bowl' })).toHaveAttribute(
      'src',
      '/api/uploads/media/ceramic.png',
    );
    expect(screen.getByText('Kiln batch 12')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://example.com/shop');
  });
});
