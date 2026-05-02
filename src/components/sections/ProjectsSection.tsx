"use client";

import { projects } from "@/data/portfolio";
import { MediaCard } from "@/components/ui/MediaCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { ProjectCategory } from "@/types/content";
import { FolderKanban } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const categoryLabels: Record<ProjectCategory, string> = {
  opensource: "OSS",
  personal: "Personal",
  parttime: "Part-time",
};

const toTitleCase = (value: string) =>
  value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

export const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState<ProjectCategory>("opensource");
  const categories = Object.keys(categoryLabels) as ProjectCategory[];
  const filteredProjects = projects.filter((project) => project.category === activeTab);

  return (
    <div className="section-container flex flex-col gap-10 md:gap-14">
      <div className="flex flex-col gap-6">
        <SectionHeading
          icon={<FolderKanban size={16} className="text-accent" />}
          prefix="Projects"
          title="Selected work across open source, product, and research."
        />

        <Tabs
          ariaLabel="Project categories"
          items={categories.map((cat) => ({
            id: cat,
            label: categoryLabels[cat],
          }))}
          selectedKey={activeTab}
          onSelectionChange={setActiveTab}
        />
      </div>

      <div className="grid min-h-[420px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.name}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.28, delay: index * 0.03 }}
              className="h-full"
            >
              <MediaCard
                href={project.url}
                title={project.name}
                description={project.description}
                meta={toTitleCase(project.type)}
                tags={project.tags}
                disabledLabel="Coming soon"
                image={{
                  ...(project.image ?? {
                    alt: `${project.name} project placeholder`,
                  }),
                  title: project.name,
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
