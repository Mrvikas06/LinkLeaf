import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VideoBlockView } from './view';

describe('VideoBlockView', () => {
  it('renders a nocookie YouTube iframe and caption', () => {
    render(
      <VideoBlockView
        data={{
          title: 'Studio tour',
          url: 'https://youtu.be/dQw4w9WgXcQ',
        }}
      />,
    );

    const frame = screen.getByTitle('Studio tour');
    expect(frame).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
    expect(screen.getByText('Studio tour')).toBeInTheDocument();
  });

  it('shows fallback text for non-allowlisted URLs', () => {
    render(
      <VideoBlockView
        data={{
          title: 'Untrusted',
          url: 'https://untrusted.example/video',
        }}
      />,
    );

    expect(screen.getByText('Unsupported video URL.')).toBeInTheDocument();
  });
});
