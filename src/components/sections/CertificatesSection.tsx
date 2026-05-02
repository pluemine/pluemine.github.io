import { certificates } from "@/data/portfolio";
import { MediaCard } from "@/components/ui/MediaCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Award } from "lucide-react";
import { CertificateItem } from "@/types/content";

const CertificateCard = ({ cert }: { cert: CertificateItem }) => {
  return (
    <MediaCard
      title={cert.title}
      description={cert.description}
      meta={cert.provider}
      icon={Award}
      image={{
        src: cert.imageUrl,
        alt: cert.title,
        mark: cert.provider,
      }}
      imageClassName="aspect-square bg-canvas-raised"
      imageContentClassName="!inset-5 !h-[calc(100%-2.5rem)] !w-[calc(100%-2.5rem)] rounded-lg object-contain"
      imageSizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
    />
  );
};

export const CertificatesSection = () => {
  return (
    <div className="section-container flex flex-col gap-10 md:gap-14">
      <SectionHeading
        icon={<Award size={16} className="text-accent" />}
        prefix="Certificates"
        title="Credentials and learning milestones."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {certificates.map((cert) => (
          <CertificateCard key={`${cert.provider}-${cert.title}`} cert={cert} />
        ))}
      </div>
    </div>
  );
};
