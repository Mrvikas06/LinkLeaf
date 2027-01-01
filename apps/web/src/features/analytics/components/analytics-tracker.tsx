'use client';

import * as React from 'react';
import { PageRenderer } from '@/features/blocks/components/page-renderer';
import type { PublicPageData } from '@/features/public/types';

export interface TrackedPublicPageProps {
  data: PublicPageData;
}

function sendEvent(payload: {
  pageId: string;
  blockId?: string;
  type: 'page_view' | 'block_click';
  referrer?: string;
}) {
  const body = JSON.stringify(payload);
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon('/api/track', blob);
      return;
    }
    void fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {
      // Analytics must never interrupt visitor browsing.
    });
  } catch {
    // Analytics must never interrupt visitor browsing.
  }
}

/**
 * Wraps PageRenderer on public pages to emit cookieless page_view and block_click events.
 */
export function TrackedPublicPage({ data }: TrackedPublicPageProps) {
  React.useEffect(() => {
    sendEvent({
      pageId: data.page.id,
      type: 'page_view',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
    });
  }, [data.page.id]);

  const handleBlockClick = React.useCallback(
    (blockId: string) => {
      sendEvent({
        pageId: data.page.id,
        blockId,
        type: 'block_click',
      });
    },
    [data.page.id],
  );

  return (
    <PageRenderer
      profile={data.profile}
      page={data.page}
      blocks={data.blocks}
      onBlockClick={handleBlockClick}
    />
  );
}
