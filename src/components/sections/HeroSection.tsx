"use client";

import { Button } from "@/components/ui/Button";
import { StatusPulse } from "@/components/ui/StatusPulse";
import { TypingText } from "@/components/ui/TypingText";
import { heroContent, socialLinks } from "@/data/portfolio";
import { getExternalLinkRel, getExternalLinkTarget } from "@/lib/links";
import * as LucideIcons from "lucide-react";
import { ArrowDown, ExternalLink } from "lucide-react";
import { motion, type Variants } from "framer-motion";

const DynamicIcon = ({
  name,
  size = 18,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) => {
  const Icon = LucideIcons[
    name as keyof typeof LucideIcons
  ] as LucideIcons.LucideIcon;
  return Icon ? <Icon size={size} className={className} /> : null;
};

export const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  } satisfies Variants;

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  } satisfies Variants;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="section-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
      >
        <div className="lg:col-span-12 flex flex-col items-start gap-7">
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 text-label text-ink-muted"
          >
            <StatusPulse />
            <span>Hi, I&apos;m Suchut</span>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-5">
            <h1 className="text-h1 max-w-4xl">
              I build digital products, AI systems, and minimal experiences.
            </h1>
            <TypingText
              texts={heroContent.roles}
              className="text-lg font-semibold text-accent md:text-xl"
            />
          </motion.div>

          <motion.p variants={itemVariants} className="text-body max-w-xl">
            {heroContent.tagline}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex sm:flex-row gap-3 w-full sm:w-auto"
          >
            <Button
              size="md"
              className="cursor-pointer"
              onPress={() =>
                window.open(
                  heroContent.resumeUrl,
                  "_blank",
                  "noopener,noreferrer",
                )
              }
            >
              View Resume
              <ExternalLink size={16} strokeWidth={2} />
            </Button>
            <Button
              size="md"
              variant="ghost"
              className="cursor-pointer"
              onPress={() => {
                document
                  .getElementById("profile")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Learn More
              <ArrowDown size={16} strokeWidth={2} />
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 pt-2"
          >
            {socialLinks.map((link) => (
              <Button
                key={link.label}
                isIconOnly
                variant="ghost"
                aria-label={link.label}
                onPress={() =>
                  window.open(
                    link.url,
                    getExternalLinkTarget(link.url),
                    getExternalLinkRel(link.url) === undefined
                      ? undefined
                      : "noopener,noreferrer",
                  )
                }
              >
                <DynamicIcon
                  name={link.icon}
                  size={18}
                  className="stroke-[1.8]"
                />
              </Button>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
