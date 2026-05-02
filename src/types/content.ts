export interface PortfolioImageMeta {
  readonly src?: string | null;
  readonly alt: string;
  readonly mark?: string;
}

export type ExperienceType =
  | "fulltime"
  | "internship"
  | "parttime"
  | "bootcamp";

export type EducationType = "university" | "highschool";

export interface ExperienceItem {
  readonly company: string;
  readonly role: string;
  readonly type: ExperienceType;
  readonly start: string;
  readonly end: string;
  readonly bullets: readonly string[];
  readonly links?: readonly { readonly label: string; readonly url: string }[];
}

export type ProjectCategory = "opensource" | "personal" | "parttime";
export type ProjectType =
  | "model"
  | "dataset"
  | "application"
  | "web"
  | "sheet"
  | "user-interface-design";

export interface ProjectItem {
  readonly name: string;
  readonly description: string;
  readonly url: string | null;
  readonly category: ProjectCategory;
  readonly type: ProjectType;
  readonly tags: readonly string[];
  readonly image?: PortfolioImageMeta;
}

export interface CertificateItem {
  readonly provider: string;
  readonly title: string;
  readonly description: string;
  readonly imageUrl: string | null;
}

export interface SkillGroup {
  readonly label: string;
  readonly skills: readonly string[];
}

export interface EducationItem {
  readonly school: string;
  readonly degree: string;
  readonly major?: string;
  readonly start: string;
  readonly end: string;
  readonly honors?: string;
  readonly type: EducationType;
}

export interface HeroContent {
  readonly name: string;
  readonly roles: readonly string[];
  readonly tagline: string;
  readonly resumeUrl: string;
}

export interface AboutContent {
  readonly location: string;
  readonly role: string;
  readonly specialization: string;
  readonly specializations: readonly SkillGroup[];
  readonly bio: readonly string[];
}

export interface SocialLink {
  readonly label: string;
  readonly url: string;
  readonly icon: string;
}
