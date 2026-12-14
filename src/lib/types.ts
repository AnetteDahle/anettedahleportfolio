export type Media = {
  url: string
  width: number
  height: number
  alt: string
}

export const PROJECT_CATEGORIES = {
  web: 'Web apps',
  full: 'Full-stack apps',
  infrastructure: 'Infrastructure',
  tools: 'Tools & CLI',
  academic: 'Academic',
} as const
export type ProjectCategory = keyof typeof PROJECT_CATEGORIES

export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  year: number
  summary: string
  /** Paragraphs, split on blank lines when coming from Strapi */
  body: string[]
  role: string
  stack: string[]
  repoUrl?: string
  liveUrl?: string
  featured: boolean
  cover: Media
}

export const CREDENTIAL_CATEGORIES = {
  certification: 'Certifications',
  education: 'Education',
} as const
export type CredentialCategory = keyof typeof CREDENTIAL_CATEGORIES

export type Credential = {
  id: string
  title: string
  issuer: string
  category: CredentialCategory
  /** ISO date, e.g. 2024-05-17 */
  issued: string
  credentialId?: string
  verifyUrl?: string
  description: string
  skills: string[]
  image: Media
}

export const SKILL_GROUPS = {
  languages: 'Languages',
  frameworks: 'Frameworks & libraries',
  infrastructure: 'Infrastructure & ops',
  practice: 'Practice',
} as const
export type SkillGroup = keyof typeof SKILL_GROUPS

export type Skill = {
  name: string
  group: SkillGroup
  /** 1–5 */
  level: number
}

export type Social = {
  platform: 'github' | 'linkedin' | 'mastodon' | 'bluesky' | 'x' | 'email' | 'website' | 'other'
  label: string
  handle: string
  url: string
}

export type Profile = {
  name: string
  role: string
  location: string
  timezone: string
  availability: string
  headline: string
  intro: string
  bio: string[]
  email: string
  socials: Social[]
  portrait?: Media
}
