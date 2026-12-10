export type Link = { label: string; href: string };

export type Metric = { value: string; label: string; detail?: string };

export type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  summary: string;
  tags: string[];
  highlights: string[];
  metrics?: Metric[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  org: string;
  year: string;
  kind: string;
  problem: string;
  approach: string;
  outcome: string;
  metrics: Metric[];
};

export type Build = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  href?: string;
  year: string;
  category: string;
  featured?: boolean;
  image?: string;
};

export type Achievement = { title: string; detail: string; year: string; category: string };

export type Leadership = { role: string; org: string; period: string; points: string[] };

export type Education = { degree: string; school: string; score: string; period: string; note?: string };

export type SiteContent = {
  name: string;
  shortName: string;
  role: string;
  location: string;
  headline: string;
  subhead: string;
  about: string[];
  avatar: string;
  resumeUrl: string;
  email: string;
  phone: string;
  links: Link[];
  openTo: string;
  heroStats: Metric[];
  principles: { title: string; body: string }[];
  experience: Role[];
  caseStudies: CaseStudy[];
  builds: Build[];
  leadership: Leadership[];
  achievements: Achievement[];
  education: Education[];
  skills: { group: string; items: string[] }[];
  life: { title: string; detail: string; icon: string }[];
  quote: { text: string; by: string };
};

export type Post = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover?: string | null;
  tags: string[];
  published: boolean;
  published_at: string | null;
};
