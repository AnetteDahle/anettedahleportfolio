/**
 * Content layer. Reads from a self-hosted Strapi (v5 REST API) when STRAPI_URL
 * is set, otherwise — or if Strapi is unreachable — falls back to the sample
 * content in ./fixtures. Pages only ever import from this module.
 *
 * Responses are cached for REVALIDATE seconds (ISR); a Strapi webhook hitting
 * /api/revalidate refreshes them immediately after publishing.
 */
import 'server-only'
import * as fixtures from './fixtures'
import {
  CREDENTIAL_CATEGORIES,
  PROJECT_CATEGORIES,
  SKILL_GROUPS,
  type Credential,
  type Media,
  type Profile,
  type Project,
  type Skill,
  type Social,
} from './types'

const STRAPI_URL = process.env.STRAPI_URL?.replace(/\/$/, '')
const TOKEN = process.env.STRAPI_API_TOKEN
const REVALIDATE = 300

/* eslint-disable @typescript-eslint/no-explicit-any */
type Raw = Record<string, any>

async function strapi<T = Raw>(path: string): Promise<T | null> {
  if (!STRAPI_URL) return null
  try {
    const res = await fetch(`${STRAPI_URL}/api/${path}`, {
      headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : undefined,
      next: { revalidate: REVALIDATE, tags: ['strapi'] },
    })
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
    const json = await res.json()
    return json.data as T
  } catch (err) {
    console.warn(`[cms] Strapi request failed for "${path}", using sample content:`, err)
    return null
  }
}

function media(raw: Raw | null | undefined, fallbackAlt: string): Media | undefined {
  if (!raw?.url) return undefined
  const url: string = raw.url.startsWith('http') ? raw.url : `${STRAPI_URL}${raw.url}`
  return {
    url,
    width: raw.width ?? 1600,
    height: raw.height ?? 1000,
    alt: raw.alternativeText || fallbackAlt,
  }
}

const placeholder = (alt: string): Media => ({ url: '/img/project-tidewatch.jpg', width: 1280, height: 800, alt })

const paragraphs = (text?: string | null) =>
  (text ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

const list = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(String) : typeof v === 'string' ? v.split(',').map((s) => s.trim()).filter(Boolean) : []

const oneOf = <T extends string>(value: unknown, options: Record<T, string>, fallback: T): T =>
  typeof value === 'string' && value in options ? (value as T) : fallback

function toProject(r: Raw): Project {
  return {
    slug: r.slug,
    title: r.title,
    category: oneOf(r.category, PROJECT_CATEGORIES, 'web'),
    year: Number(r.year) || new Date().getFullYear(),
    summary: r.summary ?? '',
    body: paragraphs(r.body),
    role: r.role ?? '',
    stack: list(r.stack),
    repoUrl: r.repoUrl || undefined,
    liveUrl: r.liveUrl || undefined,
    featured: Boolean(r.featured),
    cover: media(r.cover, r.title) ?? placeholder(r.title),
  }
}

function toCredential(r: Raw): Credential {
  return {
    id: r.documentId ?? String(r.id),
    title: r.title,
    issuer: r.issuer ?? '',
    category: oneOf(r.category, CREDENTIAL_CATEGORIES, 'certification'),
    issued: r.issued ?? '',
    credentialId: r.credentialId || undefined,
    verifyUrl: r.verifyUrl || undefined,
    description: r.description ?? '',
    skills: list(r.skills),
    image: media(r.image, r.title) ?? { ...placeholder(r.title), url: '/img/cert-network.jpg', width: 895, height: 1120 },
  }
}

/* ---------- public API ---------- */

export async function getProfile(): Promise<Profile> {
  const r = await strapi<Raw>('profile?populate=*')
  if (!r) return fixtures.profile
  const base = fixtures.profile
  return {
    name: r.name ?? base.name,
    role: r.role ?? base.role,
    location: r.location ?? base.location,
    timezone: r.timezone ?? base.timezone,
    availability: r.availability ?? base.availability,
    headline: r.headline ?? base.headline,
    intro: r.intro ?? base.intro,
    bio: r.bio ? paragraphs(r.bio) : base.bio,
    email: r.email ?? base.email,
    socials: Array.isArray(r.socials) && r.socials.length
      ? r.socials.map((s: Raw): Social => ({ platform: s.platform ?? 'other', label: s.label, handle: s.handle ?? '', url: s.url }))
      : base.socials,
    portrait: media(r.portrait, r.name ?? base.name),
  }
}

export async function getProjects(): Promise<Project[]> {
  const rows = await strapi<Raw[]>('projects?populate=cover&sort[0]=year:desc&sort[1]=title:asc&pagination[pageSize]=100')
  if (!rows) return [...fixtures.projects].sort((a, b) => b.year - a.year)
  return rows.map(toProject)
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const all = await getProjects()
  return all.find((p) => p.slug === slug)
}

export async function getCredentials(): Promise<Credential[]> {
  const rows = await strapi<Raw[]>('credentials?populate=image&sort=issued:desc&pagination[pageSize]=100')
  const items = rows ? rows.map(toCredential) : fixtures.credentials
  return [...items].sort((a, b) => b.issued.localeCompare(a.issued))
}

export async function getSkills(): Promise<Skill[]> {
  const rows = await strapi<Raw[]>('skills?sort=level:desc&pagination[pageSize]=200')
  if (!rows) return fixtures.skills
  return rows.map((r) => ({
    name: r.name,
    group: oneOf(r.group, SKILL_GROUPS, 'practice'),
    level: Math.min(5, Math.max(1, Number(r.level) || 3)),
  }))
}

export const usingStrapi = Boolean(STRAPI_URL)
