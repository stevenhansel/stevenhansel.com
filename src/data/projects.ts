import ahabLogo from '../assets/logos/ahab.svg?raw';
import stubbLogo from '../assets/logos/stubb.svg?raw';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  status?: string;
  links: ProjectLink[];
  /** Inline SVG markup drawn in currentColor, so it follows light and dark mode. */
  logo?: string;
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
    logo: ahabLogo,
  },
  {
    name: 'stubb',
    description:
      'A Rust library for embedding coding agents, including Codex, Claude Code, Pi and any ACP agent, in your own application.',
    links: [
      { label: 'crates.io', href: 'https://crates.io/crates/stubb' },
      { label: 'docs.rs', href: 'https://docs.rs/stubb' },
      { label: 'GitHub', href: 'https://github.com/spelvia/stubb' },
    ],
    logo: stubbLogo,
  },
];
