import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PdfResumeBlockView } from './view';

describe('PdfResumeBlockView', () => {
  it('toggles inline PDF iframe preview and renders Open PDF link', () => {
    render(
      <PdfResumeBlockView
        data={{
          title: 'Design CV',
          subtitle: '2026 Edition',
          fileUrl: '/api/resume/downloads/u1/cv.pdf',
        }}
      />,
    );

    expect(screen.getByRole('link', { name: 'Open PDF' })).toHaveAttribute(
      'href',
      '/api/resume/downloads/u1/cv.pdf',
    );
    expect(screen.queryByTitle('Design CV')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Preview PDF' }));
    expect(screen.getByTitle('Design CV')).toHaveAttribute(
      'src',
      '/api/resume/downloads/u1/cv.pdf',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Hide preview' }));
    expect(screen.queryByTitle('Design CV')).not.toBeInTheDocument();
  });
});
