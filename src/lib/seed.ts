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
    repo: 'https://github.com/SourceAura/srcaura.io',
    url: 'https://srcaura.io',
    role: 'Founder, Designer and Engineer',
    stack: 'Astro, TypeScript, Tailwind CSS, Bun',
    date: 1793318400,
    description: 'SrcAura Solutions studio site: luxury editorial, chapter journey, live proof, and the Insei help bot. Designed and built end to end.',
  },
  {
    repo: 'https://github.com/SourceAura/cynthia-bohn',
    url: 'https://cynthiabohnfamilylaw.com',
    role: 'Designer and Engineer',
    stack: 'Astro, TypeScript, Tailwind CSS, Cloudflare Pages',
    date: 1793577600,
    description: 'Client website for a family law practice: full redesign, live and paid in full.',
  },
  {
    repo: 'https://github.com/SourceAura/Insei',
    url: 'https://srcaura.io',
    role: 'Author and Architect',
    stack: 'TypeScript, Python, Astro, Tauri',
    date: 1792368000,
    description: 'Insei: the AI companion at the center of the studio. Answers grounded in real work, not preset lines.',
  },
  {
    repo: 'https://github.com/SourceAura/Emaki',
    url: 'https://emaki.srcaura.io',
    role: 'Author and Architect',
    stack: 'Astro, Bun, TypeScript, @wagmi/core, EAS, Base Sepolia',
    date: 1792281600,
    description: 'Proof-of-Skill passport dApp: EAS attestations of claims, projects, and stack. Unroll the scroll.',
  },
  {
    repo: 'https://github.com/SourceAura/Euthymia',
    url: 'https://github.com/SourceAura/Euthymia',
    role: 'Lead Architect',
    stack: 'TypeScript, Astro, Canvas',
    date: 1779235200,
    description: 'Euthymia: Soul Alterz, a publishable web game. The cathedral, built as a web app first.',
  },
  {
    repo: 'https://github.com/SourceAura/Valence',
    url: 'https://github.com/SourceAura/Valence',
    role: 'Author and Engineer',
    stack: 'Python, TypeScript, Local-First, XR',
    date: 1792281600,
    description: 'Spatial computing and XR shell designed for local-first immersive development environments.',
  },
]

export const SEED_SKILLS: SeedSkill[] = [
  {
    skill: 'TypeScript',
    evidenceUrl: 'https://github.com/SourceAura/Euthymia',
    level: 'Expert / Strict Mode Daily',
  },
  {
    skill: 'JavaScript',
    evidenceUrl: 'https://srcaura.io',
    level: 'Core Language / Daily',
  },
  {
    skill: 'Astro',
    evidenceUrl: 'https://github.com/SourceAura/Emaki',
    level: 'Core Stack / Static and Islands',
  },
  {
    skill: 'Tailwind CSS',
    evidenceUrl: 'https://srcaura.io',
    level: 'Design System and Layout',
  },
  {
    skill: 'Rust',
    evidenceUrl: 'https://github.com/SourceAura/eidos',
    level: 'Applied / Tauri and Desktop Builds',
  },
  {
    skill: 'React',
    evidenceUrl: 'https://github.com/SourceAura/Emaki',
    level: 'Client Islands',
  },
  {
    skill: 'Node.js',
    evidenceUrl: 'https://github.com/SourceAura/Euthymia',
    level: 'Async Systems and Servers',
  },
  {
    skill: 'Git',
    evidenceUrl: 'https://github.com/SourceAura',
    level: 'Daily / 80+ Public Repositories',
  },
  {
    skill: 'HTML5',
    evidenceUrl: 'https://srcaura.io',
    level: 'Semantic, Accessible Markup',
  },
  {
    skill: 'CSS 3',
    evidenceUrl: 'https://srcaura.io',
    level: 'Modern Layout and Motion',
  },
  {
    skill: 'Responsive Design',
    evidenceUrl: 'https://srcaura.io',
    level: 'Mobile First, Every Screen',
  },
  {
    skill: 'REST API',
    evidenceUrl: 'https://srcaura.io/api/proof',
    level: 'API Design and Integration',
  },
]
