'use client';

import { Input, Textarea } from '@/components/ui';
import type { ContactBlockData } from './schema';

export interface ContactBlockFormProps {
  data: ContactBlockData;
  onChange: (next: ContactBlockData) => void;
}

/**
 * Form controls for customizing a public contact form block.
 */
export function ContactBlockForm({ data, onChange }: ContactBlockFormProps) {
  const headingError = data.heading.trim().length === 0 ? 'Heading is required' : undefined;

  return (
    <div className="space-y-3">
      <Input
        label="Heading"
        placeholder="Send me a note"
        value={data.heading}
        error={headingError}
        onChange={(e) => onChange({ ...data, heading: e.target.value })}
      />
      <Textarea
        label="Description (optional)"
        placeholder="For commissions, speaking, or just saying hello."
        rows={2}
        value={data.description ?? ''}
        onChange={(e) => onChange({ ...data, description: e.target.value })}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="Submit button label"
          placeholder="Send message"
          value={data.submitLabel ?? ''}
          onChange={(e) => onChange({ ...data, submitLabel: e.target.value })}
        />
        <Input
          label="Confirmation message"
          placeholder="Thanks! Your message has been sent."
          value={data.successMessage ?? ''}
          onChange={(e) => onChange({ ...data, successMessage: e.target.value })}
        />
      </div>
    </div>
  );
}
