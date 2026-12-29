import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getContent } from '@/content/read';
import { socialPicture } from '@/site/social-picture';

export const dynamic = 'force-static';

const fontFile = join(
  process.cwd(),
  'node_modules/@fontsource/hanken-grotesk/files/hanken-grotesk-latin-300-normal.woff',
);

/** The picture shown where a link to the site is shared. */
export async function GET() {
  const { site, profile } = getContent();
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: '#f3f3f1',
        backgroundColor: '#0a0a0b',
        backgroundImage: 'radial-gradient(circle at 50% 118%, #33498c, #0a0a0b 62%)',
      }}
    >
      <div style={{ fontSize: 40 }}>{site.logo}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontSize: 88, letterSpacing: '-0.045em', lineHeight: 1.05 }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 34, color: '#b4b4b6' }}>{profile.role}</div>
      </div>
    </div>,
    { ...socialPicture, fonts: [{ name: 'Hanken Grotesk', data: await readFile(fontFile) }] },
  );
}
