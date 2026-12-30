'use client';

import { Input, Textarea } from '@/components/ui';
import { safeLinkSchema } from '@/lib/validation';
import type { OfferBlockData } from './schema';

export interface OfferBlockFormProps {
  data: OfferBlockData;
  onChange: (next: OfferBlockData) => void;
}

/**
 * Form controls for editing an offer card block.
 */
export function OfferBlockForm({ data, onChange }: OfferBlockFormProps) {
  const titleError = data.title.trim().length === 0 ? 'Offer title is required' : undefined;
  const urlParsed = safeLinkSchema.safeParse(data.url);
  const urlError =
    data.url.trim().length === 0 || urlParsed.success
      ? undefined
      : (urlParsed.error.issues[0]?.message ?? 'Invalid URL');

  return (
    <div className="space-y-3">
      <Input
        label="Offer title"
        placeholder="20% off studio prints"
        value={data.title}
        error={titleError}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
      />
      <Textarea
        label="Description (optional)"
        placeholder="Valid on all risograph editions until Sunday."
        rows={2}
        value={data.description ?? ''}
        onChange={(e) => onChange({ ...data, description: e.target.value })}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="Badge (optional)"
          placeholder="20% OFF"
          value={data.badge ?? ''}
          onChange={(e) => onChange({ ...data, badge: e.target.value })}
        />
        <Input
          label="Promo code (optional)"
          placeholder="PAPER20"
          value={data.code ?? ''}
          onChange={(e) => onChange({ ...data, code: e.target.value })}
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="Button label"
          placeholder="Claim offer"
          value={data.ctaLabel ?? ''}
          onChange={(e) => onChange({ ...data, ctaLabel: e.target.value })}
        />
        <Input
          label="Offer URL"
          placeholder="https://example.com/offer"
          value={data.url}
          error={urlError}
          onChange={(e) => onChange({ ...data, url: e.target.value })}
        />
      </div>
    </div>
  );
}
