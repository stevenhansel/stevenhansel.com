import type { ImageMetadata } from 'astro';
import ahabLight from '../assets/projects/ahab-session-light.png';
import ahabDark from '../assets/projects/ahab-session-dark.png';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  status?: string;
  links: ProjectLink[];
  image?: {
    light: ImageMetadata;
    dark?: ImageMetadata;
    alt: string;
  };
}

export const projects: Project[] = [
  {
    name: 'Neptune',
    description: 'A low-cost, 3D-printed robotic arm with six degrees of freedom.',
    status: 'In progress',
    links: [],
  },
  {
    name: 'Ahab',
    description:
      'A self-hosted workspace for coding agents like Claude Code and Codex, with files, terminals and Git beside them. Run it on your own machines and use it from a browser or your phone.',
    links: [
      { label: 'useahab.com', href: 'https://useahab.com' },
      { label: 'GitHub', href: 'https://github.com/spelvia/ahab' },
    ],
    image: {
      light: ahabLight,
      dark: ahabDark,
      alt: 'An Ahab session: a request to add rate limiting to an API, the agent\'s completed plan, and the files it read and edited.',
    },
  },
  {
    name: 'stubb',
    description:
      'A Rust library for embedding coding agents, including Codex, Claude Code, Pi and any ACP agent, in your own application.',
    links: [{ label: 'GitHub', href: 'https://github.com/spelvia/stubb' }],
  },
];
