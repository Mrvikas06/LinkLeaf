import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MusicBlockView } from './view';

describe('MusicBlockView', () => {
  it('renders a Spotify embed iframe with optional label', () => {
    render(
      <MusicBlockView
        data={{
          title: 'Studio mix',
          url: 'https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC',
        }}
      />,
    );

    const frame = screen.getByTitle('Studio mix');
    expect(frame).toHaveAttribute(
      'src',
      'https://open.spotify.com/embed/track/4uLU6hMCjMI75M1A2tKUQC',
    );
  });

  it('renders fallback for unsupported hosts', () => {
    render(
      <MusicBlockView
        data={{
          title: 'Bad',
          url: 'https://bad.example/song',
        }}
      />,
    );

    expect(screen.getByText('Unsupported music URL.')).toBeInTheDocument();
  });
});
