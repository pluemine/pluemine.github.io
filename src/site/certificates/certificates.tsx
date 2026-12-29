import { byDate } from '@/content/arrange';
import { formatMonth } from '@/content/dates';
import { pictureOf } from '@/content/pictures';
import type { Certificate } from '@/content/schema';
import { PictureCover } from '@/ui/cover/covers';
import { Section } from '@/ui/section/section';
import { Tile } from '@/ui/tile/tile';
import { counted } from '../counted';
import { CutTiles } from '../cut-tiles';
import { CertificateLink } from './certificate-viewer';

export function Certificates({
  title,
  certificates,
}: {
  title: string;
  certificates: Certificate[];
}) {
  return (
    <Section
      id="certificates"
      title={title}
      aside={counted(certificates.length, 'certificate')}
      startsWith="tile"
    >
      <CutTiles
        onPhone={2}
        items={byDate(certificates)}
        render={(certificate, isExtra) => (
          <Tile
            key={certificate.id}
            as={CertificateLink}
            href={pictureOf(certificate.id)}
            cover={<PictureCover src={pictureOf(certificate.id)} />}
            title={certificate.title}
            detail={`${certificate.issuer}, ${formatMonth(certificate.date)}`}
            leadsTo="view"
            isExtra={isExtra}
          />
        )}
      />
    </Section>
  );
}
