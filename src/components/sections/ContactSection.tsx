import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPulse } from "@/components/ui/StatusPulse";
import { VisualImage } from "@/components/ui/VisualImage";
import { footerContent, socialLinks } from "@/data/portfolio";
import {
  getDisplayUrl,
  getExternalLinkRel,
  getExternalLinkTarget,
} from "@/lib/links";
import {
  ArrowUpRight,
  BrainCircuit,
  Github,
  Linkedin,
  Mail,
  Signal,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Mail,
  Github,
  BrainCircuit,
  Linkedin,
};

export const ContactSection = () => {
  return (
    <div className="section-container flex flex-col gap-10 md:gap-14 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <SectionHeading
            icon={<Signal size={14} className="text-accent" />}
            prefix="Contact"
            title="Let us build something precise and useful."
          />

          <div className="divide-y divide-line border-y border-line">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon] || ArrowUpRight;

              return (
                <a
                  key={link.label}
                  href={link.url}
                  target={getExternalLinkTarget(link.url)}
                  rel={getExternalLinkRel(link.url)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas-raised text-accent">
                    <Icon size={18} strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1 flex items-center gap-2 text-caption text-ink-muted">
                      <StatusPulse />
                      {link.label}
                    </div>
                    <p className="truncate text-body-sm text-ink-secondary transition-colors group-hover:text-ink">
                      {getDisplayUrl(link.url)}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="link-arrow-icon text-ink-muted group-hover:text-accent"
                  />
                </a>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <VisualImage
            image={{
              alt: "Calm contact workspace for collaboration",
              mark: "Open Collaboration",
            }}
            className="aspect-[4/3] w-full"
          />
        </div>
      </div>

      <footer className="border-t border-line pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-caption text-ink-muted">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <p>© {footerContent.copyright}</p>
          <span className="hidden h-1 w-1 rounded-full bg-ink-disabled sm:block" />
          <p>Released {footerContent.releaseDate}</p>
        </div>
        <div className="flex items-center gap-2">
          <StatusPulse />
          {footerContent.location}
        </div>
      </footer>
    </div>
  );
};
