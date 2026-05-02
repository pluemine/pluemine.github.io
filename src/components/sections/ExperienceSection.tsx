"use client";

import { additionalExperience, experience } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Tabs } from "@/components/ui/Tabs";
import { ExperienceItem } from "@/types/content";
import { Briefcase, ExternalLink, GraduationCap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { useState } from "react";

type ExperienceMode = "professional" | "additional";

const experienceGroups: Record<
  ExperienceMode,
  {
    label: string;
    icon: ReactNode;
    items: readonly ExperienceItem[];
  }
> = {
  professional: {
    label: "Professional",
    icon: <Briefcase size={16} />,
    items: experience,
  },
  additional: {
    label: "Additional",
    icon: <GraduationCap size={16} />,
    items: additionalExperience,
  },
};

const experienceTypeLabels: Record<ExperienceItem["type"], string> = {
  fulltime: "Full-time",
  internship: "Internship",
  parttime: "Part-time",
  bootcamp: "Bootcamp",
};

const TimelineRow = ({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) => {
  const [expanded, setExpanded] = useState(false);
  const summaryBullets = item.bullets.slice(0, 2);
  const detailBullets = item.bullets.slice(2);
  const canExpand = detailBullets.length > 0 || !!item.links?.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.38, delay: index * 0.05 }}
      className="grid grid-cols-1 gap-3 border-b border-line/70 pb-8 sm:grid-cols-[9rem_1fr] sm:gap-5"
    >
      <div className="text-caption text-ink-muted sm:pt-1">
        {item.start} - {item.end}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-h3">{item.role}</h3>
            <p className="mt-1 text-ui text-ink-muted">
              {item.company}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Tag variant="outline" size="xs">
              {experienceTypeLabels[item.type]}
            </Tag>
          </div>
        </div>

        <ul className="mt-4 space-y-2.5">
          {summaryBullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-body-sm">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.32, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-5">
                {detailBullets.length > 0 && (
                  <ul className="space-y-2.5">
                    {detailBullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-body-sm"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.links && item.links.length > 0 && (
                  <div className="flex flex-wrap gap-3 border-t border-line pt-4">
                    {item.links.map((link) => (
                      <Button
                        key={link.url}
                        size="sm"
                        variant="outline"
                        onPress={() =>
                          window.open(link.url, "_blank", "noopener,noreferrer")
                        }
                      >
                        {link.label}
                        <ExternalLink size={14} />
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {canExpand && (
          <Button
            onClick={() => setExpanded((value) => !value)}
            size="sm"
            variant="ghost"
            className="mt-4"
            aria-expanded={expanded}
          >
            {expanded ? "Show less" : "Show more"}
          </Button>
        )}
      </div>
    </motion.article>
  );
};

export const ExperienceSection = () => {
  const [mode, setMode] = useState<ExperienceMode>("professional");
  const activeGroup = experienceGroups[mode];

  return (
    <div className="section-container flex flex-col gap-10 md:gap-14">
      <div className="flex flex-col gap-6">
        <SectionHeading
          icon={<Briefcase size={16} className="text-accent" />}
          prefix="Experience"
          title="A practical path across AI engineering, product design, and automation."
        />

        <Tabs
          ariaLabel="Experience categories"
          items={(Object.keys(experienceGroups) as ExperienceMode[]).map(
            (key) => ({
              id: key,
              label: (
                <>
                  {experienceGroups[key].icon}
                  {experienceGroups[key].label}
                </>
              ),
            }),
          )}
          selectedKey={mode}
          onSelectionChange={setMode}
        />
      </div>

      <div className="relative">
        <div className="flex flex-col gap-8">
          {activeGroup.items.map((item, index) => (
            <TimelineRow
              key={`${mode}-${item.company}-${item.start}`}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
