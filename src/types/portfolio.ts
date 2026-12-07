export type ThemeMode = 'dark' | 'light';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram' | 'facebook';
  label: string;
  handle: string;
  url: string;
}

export interface QualificationSubject {
  name: string;
  grade: string;
}

export interface SecondaryQualification {
  id: string;
  code: string;
  title: string;
  zScore: string;
  highlight: string;
  subjects: QualificationSubject[];
}

export interface ProfileData {
  fullName: string;
  displayName: string;
  headline: string;
  subHeadline: string;
  intro: string;
  location: string;
  email: string;
  availabilityStatus: string;
  careerIdentities: string[];
  technicalInterests: string[];
  aboutParagraphs: string[];
  education: {
    institution: string;
    degree: string;
    year: string;
    expectedGraduation: string;
    location: string;
    logoSrc: string;
  };
  qualifications: SecondaryQualification[];
  resumePdfUrl: string;
  socials: SocialLink[];
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  description: string;
  items: string[];
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  problemSolved: string;
  description: string;
  contribution: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
}

export interface JourneyItem {
  id: string;
  phase: string;
  title: string;
  context: string;
  summary: string;
  tags: string[];
}
