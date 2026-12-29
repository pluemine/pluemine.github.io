import { readPicture } from '@/content/pictures';
import { getContent } from '@/content/read';

export const dynamic = 'force-static';
export const dynamicParams = false;

const extension = '.webp';

export const generateStaticParams = () =>
  getContent().certificates.map(({ id }) => ({ file: `${id}${extension}` }));

/** Serves the pictures from the content folder, so that they stay beside the text about them. */
export async function GET(_: Request, { params }: RouteContext<'/certificates/[file]'>) {
  const { file } = await params;
  return new Response(new Uint8Array(readPicture(file.slice(0, -extension.length))), {
    headers: { 'Content-Type': 'image/webp' },
  });
}
