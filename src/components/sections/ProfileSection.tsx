"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Tabs } from "@/components/ui/Tabs";
import { aboutContent, education, skillGroups } from "@/data/portfolio";
import type { EducationItem, SkillGroup } from "@/types/content";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import {
  GraduationCap,
  School,
  Target,
  UserRound,
  Wrench,
} from "lucide-react";
import { useState } from "react";

const eduIconMap: Record<EducationItem["type"], LucideIcons.LucideIcon> = {
  university: GraduationCap,
  highschool: School,
};

const profileMeta = [
  aboutContent.location,
  aboutContent.role,
  aboutContent.specialization,
];

const renderHighlightedText = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, i) => {
    if (
      (part.startsWith("**") && part.endsWith("**")) ||
      (part.startsWith("`") && part.endsWith("`"))
    ) {
      return (
        <span key={i} className="font-semibold text-ink">
          {part.startsWith("**") ? part.slice(2, -2) : part.slice(1, -1)}
        </span>
      );
    }
    return part;
  });
};

const SubsectionHeader = ({
  icon: Icon,
  title,
}: {
  icon: LucideIcons.LucideIcon;
  title: string;
}) => (
  <div className="flex items-center gap-3">
    <Icon size={14} className="shrink-0 text-accent" />
    <h3 className="text-label text-ink-muted">{title}</h3>
    <div className="h-px min-w-8 flex-1 bg-line/80" />
  </div>
);

const FocusAreaCard = ({
  group,
  index,
  limit,
}: {
  group: SkillGroup;
  index: number;
  limit?: number;
}) => {
  const skills = group.skills.slice(0, limit);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="flex flex-col gap-4 border-b border-line/60 pb-5 last:border-b-0 last:pb-0"
    >
      <div className="flex flex-col gap-3">
        <h4 className="text-card-title">{group.label}</h4>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Tag key={skill} variant="outline" size="xs">
              {skill}
            </Tag>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const CoreStackCard = ({
  group,
  index,
}: {
  group: SkillGroup;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.35, delay: index * 0.04 }}
    className="flex flex-col gap-3 border-b border-line/60 pb-5 last:border-b-0 last:pb-0"
  >
    <h4 className="text-card-title">{group.label}</h4>
    <div className="flex flex-wrap gap-2">
      {group.skills.map((skill) => (
        <Tag key={skill} variant="outline" size="xs">
          {skill}
        </Tag>
      ))}
    </div>
  </motion.div>
);

const EducationTimelineRow = ({
  item,
  index,
}: {
  item: EducationItem;
  index: number;
}) => {
  const EduIcon = eduIconMap[item.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="grid grid-cols-1 gap-3 border-b border-line/70 pb-8 sm:grid-cols-[9rem_1fr] sm:gap-5"
    >
      <p className="text-caption text-ink-muted sm:pt-1">
        {item.start} - {item.end}
      </p>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <EduIcon size={15} className="shrink-0 text-accent" />
          <h4 className="text-h3">{item.school}</h4>
        </div>
        <p className="mt-1 text-ui text-ink-muted">{item.degree}</p>
        {item.honors && (
          <Tag variant="outline" size="xs" className="mt-3">
            {item.honors}
          </Tag>
        )}
      </div>
    </motion.div>
  );
};

export const ProfileSection = () => {
  const [activeTab, setActiveTab] = useState<"focus-areas" | "core-stack">(
    "focus-areas",
  );

  return (
    <div className="section-container flex flex-col gap-12 md:gap-16">
      <SectionHeading
        icon={<UserRound size={15} className="text-accent" />}
        prefix="Profile"
        title="A compact view of background, education, and working stack."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <section className="flex flex-col gap-6">
            <SubsectionHeader icon={UserRound} title="Profile snapshot" />
            <div className="space-y-5 text-body">
              {aboutContent.bio.map((paragraph) => (
                <p key={paragraph}>{renderHighlightedText(paragraph)}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {profileMeta.map((item) => (
                <Tag key={item} variant="outline" size="xs">
                  {item}
                </Tag>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-7">
          <section className="flex flex-col gap-6">
            <SubsectionHeader icon={Target} title="Skills snapshot" />
            <Tabs
              ariaLabel="Profile skill groups"
              items={[
                {
                  id: "focus-areas",
                  label: (
                    <>
                      <Target size={16} />
                      Focus areas
                    </>
                  ),
                },
                {
                  id: "core-stack",
                  label: (
                    <>
                      <Wrench size={16} />
                      Core stack
                    </>
                  ),
                },
              ]}
              selectedKey={activeTab}
              onSelectionChange={setActiveTab}
            />

            <div className="flex flex-col gap-4">
              {activeTab === "focus-areas"
                ? aboutContent.specializations.map((group, index) => (
                    <FocusAreaCard
                      key={group.label}
                      group={group}
                      index={index}
                      limit={4}
                    />
                  ))
                : skillGroups.map((group, index) => (
                    <CoreStackCard
                      key={group.label}
                      group={group}
                      index={index}
                    />
                  ))}
            </div>
          </section>
        </div>
      </div>

      <section className="flex flex-col gap-8">
        <SubsectionHeader icon={GraduationCap} title="Education" />

        <div className="flex flex-col gap-8">
          {education.map((item, index) => (
            <EducationTimelineRow key={item.school} item={item} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
};
