import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PublicProfileView } from './public-profile-view';
import type { PublicPageData } from '../types';

const sampleData: PublicPageData = {
  profile: {
    user_id: 'user-1',
    username: 'maya',
    name: 'Maya Lin',
    bio: 'Independent illustrator and zine maker.',
    avatar_url: null,
    socials: { github: 'https://github.com/maya' },
  },
  page: {
    id: 'page-1',
    theme: 'paper-sage',
    font: 'newsreader',
    corner: 'soft',
    layout: 'card',
    published: true,
    seo: {},
    favicon_url: null,
  },
  blocks: [
    {
      id: 'b1',
      type: 'link',
      position: 0,
      visible: true,
      data: { title: 'Portfolio', url: 'https://maya.example' },
    },
  ],
  publishedAt: '2026-01-01T00:00:00.000Z',
};

describe('PublicProfileView', () => {
  it('renders profile name, handle, bio, and published links', () => {
    render(<PublicProfileView data={sampleData} />);

    expect(screen.getByText('Maya Lin')).toBeInTheDocument();
    expect(screen.getByText('@maya')).toBeInTheDocument();
    expect(screen.getByText('Independent illustrator and zine maker.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Portfolio/i })).toHaveAttribute(
      'href',
      'https://maya.example',
    );
    expect(screen.getByRole('link', { name: 'Made with Linkleaf' })).toHaveAttribute('href', '/');
  });

  it('shows empty state message when no blocks are published', () => {
    render(<PublicProfileView data={{ ...sampleData, blocks: [] }} />);
    expect(screen.getByText('No links published yet.')).toBeInTheDocument();
  });
});
