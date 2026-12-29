import { ImageResponse } from 'next/og';
import { getCachedPublicPage } from '@/features/public/cache';
import { buildOgCardModel } from '@/features/public/og-helpers';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const data = await getCachedPublicPage(username);
  const card = buildOgCardModel(username, data);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F7F1E3',
        padding: '48px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FDF9EE',
          border: '2px solid #242320',
          borderRadius: '24px',
          boxShadow: '8px 8px 0 #242320',
          padding: '48px',
          color: '#242320',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div
            style={{
              width: '88px',
              height: '88px',
              borderRadius: '9999px',
              backgroundColor: '#2F6B4F',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              fontWeight: 700,
            }}
          >
            {card.initial}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '48px', fontWeight: 700, lineHeight: 1.1 }}>
              {card.displayName}
            </div>
            <div style={{ fontSize: '26px', color: '#4B463F', marginTop: '8px' }}>
              {card.handle}
            </div>
          </div>
        </div>

        <div style={{ fontSize: '30px', lineHeight: 1.45, color: '#4B463F' }}>{card.bio}</div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #C2B8A2',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#2F6B4F',
            fontWeight: 600,
          }}
        >
          <span>
            {card.linkCount === 1 ? '1 curated link' : `${card.linkCount} curated links`}
          </span>
          <span>linkleaf</span>
        </div>
      </div>
    </div>,
    size,
  );
}
