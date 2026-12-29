import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SeoForm } from './seo-form';

describe('SeoForm', () => {
  it('updates SEO title, description, and noIndex toggle', () => {
    const onChangeSeo = vi.fn();
    const onChangeFavicon = vi.fn();

    render(
      <SeoForm
        seo={{ title: 'Initial Title', description: '', noIndex: false }}
        faviconUrl={null}
        onChangeSeo={onChangeSeo}
        onChangeFavicon={onChangeFavicon}
      />,
    );

    fireEvent.change(screen.getByLabelText('SEO title'), {
      target: { value: 'New SEO Title' },
    });
    expect(onChangeSeo).toHaveBeenCalledWith({
      title: 'New SEO Title',
      description: '',
      noIndex: false,
    });

    fireEvent.click(screen.getByLabelText(/Hide page from search engines/i));
    expect(onChangeSeo).toHaveBeenCalledWith({
      title: 'Initial Title',
      description: '',
      noIndex: true,
    });
  });

  it('allows removing an existing favicon', () => {
    const onChangeFavicon = vi.fn();

    render(
      <SeoForm
        seo={{}}
        faviconUrl="/api/uploads/media/icon.png"
        onChangeSeo={vi.fn()}
        onChangeFavicon={onChangeFavicon}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onChangeFavicon).toHaveBeenCalledWith(null);
  });
});
