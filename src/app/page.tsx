import { BlogSection } from "@/components/sections/BlogSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

import { getAllPosts } from "@/lib/blog";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      <SectionWrapper id="profile">
        <ProfileSection />
      </SectionWrapper>
      <SectionWrapper id="experience">
        <ExperienceSection />
      </SectionWrapper>
      <SectionWrapper id="projects">
        <ProjectsSection />
      </SectionWrapper>
      <SectionWrapper id="certificates">
        <CertificatesSection />
      </SectionWrapper>
      <SectionWrapper id="blog">
        <BlogSection posts={posts} />
      </SectionWrapper>
      <SectionWrapper id="contact">
        <ContactSection />
      </SectionWrapper>
    </main>
  );
}
