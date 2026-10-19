export interface SeedProject {
  repo: string
  url: string
  role: string
  stack: string
  date: number
  description: string
}

export interface SeedSkill {
  skill: string
  evidenceUrl: string
  level: string
}

export const SEED_PROJECTS: SeedProject[] = [
  {
    repo: 'https://github.com/SourceAura/Emaki',
    url: 'https://emaki.dev',
    role: 'Author & Architect',
    stack: 'Astro, Bun, TypeScript, @wagmi/core, EAS, Base Sepolia',
    date: 1729267200,
    description: 'Proof-of-Skill passport dApp: on-chain EAS attestations of claims, projects, and stack. Unroll the scroll.',
  },
  {
    repo: 'https://github.com/SourceAura/Euthymia',
    url: 'https://github.com/SourceAura/Euthymia',
    role: 'Lead Architect',
    stack: 'TypeScript, Node, WebSockets, Canvas',
    date: 1729094400,
    description: 'Multiplayer web game client/server architecture with low-latency state synchronization.',
  },
  {
    repo: 'https://github.com/SourceAura/valence',
    url: 'https://github.com/SourceAura/valence',
    role: 'Author & Engineer',
    stack: 'Python, TypeScript, Local-First, XR',
    date: 1728576000,
    description: 'Spatial computing & XR shell designed for local-first immersive development environments.',
  },
  {
    repo: 'https://github.com/SourceAura/sourceaura.github.io',
    url: 'https://sourceaura.github.io',
    role: 'Designer & Engineer',
    stack: 'Astro, TypeScript, Tailwind, Content Collections',
    date: 1727712000,
    description: 'Portfolio concierge (Insei) featuring corpus search, retrieval, and bespoke interactive shaders.',
  },
]

export const SEED_SKILLS: SeedSkill[] = [
  {
    skill: 'TypeScript',
    evidenceUrl: 'https://github.com/SourceAura/Euthymia',
    level: 'Expert / Strict Mode Daily',
  },
  {
    skill: 'Astro',
    evidenceUrl: 'https://github.com/SourceAura/Emaki',
    level: 'Core Stack / Static & Islands',
  },
  {
    skill: 'wagmi / viem',
    evidenceUrl: 'https://github.com/SourceAura/Emaki',
    level: 'Smart Contract Integration & EAS',
  },
  {
    skill: 'Node.js',
    evidenceUrl: 'https://github.com/SourceAura/Euthymia',
    level: 'Async Systems & Server Daemons',
  },
  {
    skill: 'Python',
    evidenceUrl: 'https://github.com/SourceAura/valence',
    level: 'Tooling, XR Shell & Microservices',
  },
  {
    skill: 'React / Next.js',
    evidenceUrl: 'https://github.com/SourceAura/Emaki',
    level: 'Modern Client Component Islands',
  },
  {
    skill: 'Arch Linux',
    evidenceUrl: 'https://github.com/SourceAura',
    level: 'Host OS & Development Environment',
  },
]
