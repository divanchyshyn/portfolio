type Month = '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12';

/** `YYYY-MM`. A month that does not exist fails the type check. */
export type IsoMonth = `${number}-${Month}`;

export interface Profile {
  name: string;
  headline: string;
  city: string;
  country: string;
  /** ISO 3166-1 alpha-2, for structured data. */
  countryCode: string;
  /** Opening text on the home page and the CV. */
  intro: string;
  /** Paragraphs of the About section. */
  about: string[];
  /** Used for the meta description and link previews. */
  description: string;
  linkedin: string;
  github: string;
}

export interface Role {
  company: string;
  companyUrl?: string;
  title: string;
  start: IsoMonth;
  /** Left out while the role is current. */
  end?: IsoMonth;
  summary: string;
  /** Left out for older roles, which then render as a short entry. */
  highlights?: string[];
  tech: string[];
}

export interface AiPractice {
  intro: string;
  points: string[];
  conclusion: string;
  link: { label: string; url: string };
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  url: string;
  sourceUrl: string;
  tech: string[];
}

export interface SpokenLanguage {
  name: string;
  level: string;
}

export interface Education {
  period: string;
  school: string;
  degree: string;
}
