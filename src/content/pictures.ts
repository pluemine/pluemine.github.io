import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { imageSize } from 'image-size';

export const pictureOf = (certificateId: string) => `/certificates/${certificateId}.webp`;

export const readPicture = (certificateId: string) =>
  readFileSync(join(process.cwd(), 'content/certificates', `${certificateId}.webp`));

export function sizeOfPicture(certificateId: string): { width: number; height: number } {
  const { width, height } = imageSize(readPicture(certificateId));
  return { width, height };
}
