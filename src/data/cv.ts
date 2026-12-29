// Everything the site and the CV say. Pages and components only render this file.
import type {
  AiPractice,
  Education,
  Profile,
  Project,
  Role,
  SkillGroup,
  SpokenLanguage,
} from './types';

export const profile: Profile = {
  name: 'Dmytro Ivanchyshyn',
  headline: 'Tech lead and backend engineer',
  city: 'Oslo',
  country: 'Norway',
  countryCode: 'NO',
  intro:
    'I build backend systems and help teams build them well. Most of my work since 2013 has been in C# and .NET. These days the language matters less to me than the design, and AI agents are a normal part of how I work.',
  about: [
    'I have worked as a backend developer since 2013. From 2020, at CarNext, Ayvens and Eneco, my roles combined hands-on development with technical direction and coaching.',
    'Outside work you will find me in the Norwegian mountains when the weather allows it.',
  ],
  description:
    'Dmytro Ivanchyshyn, tech lead and backend engineer in Oslo. Backend systems since 2013, mostly in C# and .NET, with AI agents as part of daily work.',
  linkedin: 'https://www.linkedin.com/in/dmytro-ivanchyshyn-830444b1/',
  github: 'https://github.com/divanchyshyn',
};

/** Most recent role first. */
export const experience: Role[] = [
  {
    company: 'Sector Alarm',
    companyUrl: 'https://www.sectoralarm.com/',
    title: 'Senior Software Engineer',
    start: '2026-05',
    summary:
      'Backend services for a home security company that protects more than 730,000 homes and businesses in Europe.',
    highlights: [
      'Develop services on Azure and Kubernetes for the platform that connects alarm devices, the customer app and the alarm receiving centre.',
      'Use Claude Code daily to design, write and review code, and help colleagues adopt it through shared instructions, guidelines and coaching.',
    ],
    tech: ['C#', '.NET', 'Azure', 'Kubernetes', 'Docker', 'Claude Code'],
  },
  {
    company: 'Eneco',
    companyUrl: 'https://www.eneco.nl/en/about-us/',
    title: 'Senior Software Engineer',
    start: '2024-08',
    end: '2026-04',
    summary:
      'Led development in the Flex Optimization team, part of Eneco’s Virtual Power Plant. The services support flex trading and portfolio optimisation.',
    highlights: [
      'Defined service boundaries and integration patterns, aligned them with the other teams in the Virtual Power Plant, and recorded decisions as ADRs.',
      'Designed multi-tenancy with a separate data store per tenant, so tenants are isolated and scale independently.',
      'Delivered battery co-location, where batteries share a grid connection with wind and solar.',
      'Moved messaging from MassTransit to Wolverine, avoiding a future licence cost of about €12k a year, and upgraded the services from .NET 8 to .NET 10.',
      'Planned the team’s work, ran technical interviews and coached developers.',
    ],
    tech: [
      'C#',
      '.NET',
      'Azure Service Bus',
      'Event Hubs',
      'Cosmos DB',
      'PostgreSQL',
      'SQL Server',
      'Wolverine',
      'Docker',
      'Datadog',
      'Azure DevOps',
    ],
  },
  {
    company: 'Ayvens',
    companyUrl: 'https://www.ayvens.com/en-cp/',
    title: 'Team Lead',
    start: '2023-01',
    end: '2024-07',
    summary:
      'Responsible for delivery in the Self Service domain, mainly MyPortal, where fleet managers and drivers see their lease contracts.',
    highlights: [
      'Planned work with the product owner and management, set the testing strategy and coached engineers.',
      'Changed the onboarding flow from synchronous to event-driven, so it scales better and tolerates failures.',
      'Introduced SonarQube, unified error handling, API versioning and a zero-warnings policy. Unit test coverage reached 80%.',
      'Set up logging, tracing and alerts with OpenTelemetry, Datadog and Opsgenie.',
    ],
    tech: ['C#', '.NET', 'PostgreSQL', 'NServiceBus', 'AWS', 'Kubernetes', 'Docker', 'GitLab'],
  },
  {
    company: 'CarNext (BCA Group)',
    companyUrl: 'https://www.bca.com/',
    title: 'Tech Lead / Senior Software Engineer',
    start: '2020-02',
    end: '2022-12',
    summary:
      'Led architecture and delivery for about 12 event-driven services in finance: self-billing, invoicing and supplier integration.',
    highlights: [
      'Defined service boundaries so that services could be deployed and monitored independently.',
      'Established coding standards, review practice and a test strategy.',
      'Replaced invoice exchange over FTP with a REST integration. Transfer time fell to under five seconds, integration incidents by about 70% and related support tickets by about 90%.',
      'Ran technical interviews, hired engineers and coached the team.',
    ],
    tech: ['C#', '.NET', 'Kafka', 'PostgreSQL', 'AWS', 'Docker', 'Prometheus', 'Grafana', 'GitLab'],
  },
  {
    company: 'Virtual Affairs (now iO)',
    companyUrl: 'https://www.iodigital.com/',
    title: 'Software Engineer / Sitecore Developer',
    start: '2018-10',
    end: '2020-01',
    summary: 'Sitecore and .NET Core solutions for banks and insurers.',
    tech: ['C#', 'ASP.NET Core', 'Sitecore', 'AWS', 'Docker'],
  },
  {
    company: 'Unic',
    companyUrl: 'https://www.unic.com/',
    title: 'Professional Application Engineer / Sitecore Developer',
    start: '2017-11',
    end: '2018-09',
    summary: 'Content-driven websites on Sitecore.',
    tech: ['C#', 'ASP.NET MVC', 'Sitecore'],
  },
  {
    company: 'DGS (Demant)',
    companyUrl: 'https://www.demant.pl/',
    title: 'Software Engineer',
    start: '2015-06',
    end: '2017-10',
    summary:
      'Hearing-aid fitting software for Oticon, Bernafon and Sonic. Worked on business logic and algorithms in a team across Denmark, Poland and Switzerland.',
    tech: ['C#', '.NET Framework', 'WPF', 'WCF', 'SQL Server'],
  },
  {
    company: 'Rothausen Development',
    companyUrl: 'https://www.rothausendevelopment.com/',
    title: 'Software Engineer, backend and iOS',
    start: '2013-11',
    end: '2015-05',
    summary:
      'Backend and native iOS app for travel planning and booking, as one of three developers.',
    tech: ['C#', 'ASP.NET MVC', 'SQL Server', 'Swift'],
  },
];

export const aiPractice: AiPractice = {
  intro:
    'AI agents write most of the code in my own projects. I decide what to build, agree the design and approve each release.',
  points: [
    'The rules live in the repository: conventions, limits and a definition of done that agents must follow.',
    'In Learn and play, the agent that writes a change opens a pull request and does not merge its own work. A coordinating agent checks and merges it. Agents never start a release.',
    'Tests and a security scan run on every pull request there, and a person approves production.',
    'Earlier I built a pipeline there with OpenCode and GitHub Actions: a labelled issue started an agent that opened a pull request, and a second, read-only agent reviewed it.',
  ],
  conclusion: 'This is also how I work in languages I know less well, such as Rust.',
  link: {
    label: 'The rules agents follow in Learn and play',
    url: 'https://github.com/divanchyshyn/learn-and-play/blob/main/AGENTS.md',
  },
};

export const projects: Project[] = [
  {
    name: 'Skill Trail',
    description:
      'A private web app that turns everyday reading into a dive: each page read takes a submarine ten metres deeper. Used by one family and a few people they invite.',
    url: 'https://skilltrail.divanchyshyn.com/',
    sourceUrl: 'https://github.com/divanchyshyn/skill-trail',
    tech: ['Rust', 'TypeScript', 'React', 'PostgreSQL', 'Google Cloud Run'],
  },
  {
    name: 'Learn and play',
    description:
      'Maths games for children, in Norwegian, set in a 3D harbour. Solved problems earn play money for building a tugboat and other vehicles. It is a static site with no accounts, and works offline after the first visit.',
    url: 'https://play2learn.divanchyshyn.com/',
    sourceUrl: 'https://github.com/divanchyshyn/learn-and-play',
    tech: ['TypeScript', 'React', 'Three.js', 'Cloudflare Workers'],
  },
];

export const skills: SkillGroup[] = [
  {
    title: 'Backend',
    items: [
      'C#',
      '.NET',
      'ASP.NET Core',
      'Entity Framework',
      'PostgreSQL',
      'SQL Server',
      'Cosmos DB',
    ],
  },
  {
    title: 'Messaging',
    items: [
      'Kafka',
      'Azure Service Bus',
      'Event Hubs',
      'SQS',
      'NServiceBus',
      'MassTransit',
      'Wolverine',
    ],
  },
  {
    title: 'Cloud and operations',
    items: ['Azure', 'AWS', 'Kubernetes', 'Docker', 'OpenTelemetry', 'Datadog', 'Grafana'],
  },
  {
    title: 'Architecture',
    items: ['Microservices', 'Event-driven design', 'DDD', 'CQRS', 'C4', 'ADRs'],
  },
  {
    title: 'AI-assisted development',
    items: ['Claude Code', 'OpenCode', 'Agent instructions', 'Automated review in CI'],
  },
  {
    title: 'Also used',
    items: ['TypeScript', 'React', 'Rust', 'Swift'],
  },
];

export const spokenLanguages: SpokenLanguage[] = [
  { name: 'Ukrainian', level: 'native' },
  { name: 'English', level: 'C1' },
  { name: 'Russian', level: 'C2' },
  { name: 'Polish', level: 'C1' },
  { name: 'Dutch', level: 'B2' },
];

export const education: Education[] = [
  {
    period: '2006 – 2011',
    school: 'Khmelnytskyi National University',
    degree: 'Master in System Programming',
  },
];

/** Texts that belong to the page rather than to the CV. */
export const copy = {
  projectsIntro: 'Things I build outside work, usually to try a technology properly.',
  contact: 'LinkedIn is the easiest way to reach me.',
  notFound: 'The page you are looking for does not exist or has moved.',
};

export const sourceUrl = 'https://github.com/divanchyshyn/portfolio';
export const cvPdfPath = '/dmytro-ivanchyshyn-cv.pdf';
