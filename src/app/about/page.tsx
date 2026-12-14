import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getCredentials, getProfile, getSkills } from '@/lib/cms'
import { formatDate } from '@/lib/format'
import { CREDENTIAL_CATEGORIES, SKILL_GROUPS, type SkillGroup } from '@/lib/types'

export const metadata: Metadata = { title: 'About', description: 'Background, skills and the path through school and certifications.' }

export default async function AboutPage() {
  const [profile, skills, credentials] = await Promise.all([getProfile(), getSkills(), getCredentials()])
  const groups = (Object.keys(SKILL_GROUPS) as SkillGroup[])
    .map((g) => ({ key: g, label: SKILL_GROUPS[g], items: skills.filter((s) => s.group === g).sort((a, b) => b.level - a.level) }))
    .filter((g) => g.items.length)
  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .join('')

  return (
    <div className="page">
      <section className="wrap about">
        <header className="page__head about__head">
          <p className="eyebrow reveal">About · {profile.location}</p>
          <h1 className="page__title reveal" style={{ '--i': 1 } as React.CSSProperties}>
            Hei, I’m <em>{profile.name.split(' ')[0]}.</em>
          </h1>
        </header>
        <figure className="about__portrait reveal" style={{ '--i': 2 } as React.CSSProperties}>
          {profile.portrait ? (
            <Image
              src={profile.portrait.url}
              alt={profile.portrait.alt}
              width={profile.portrait.width}
              height={profile.portrait.height}
              sizes="(max-width: 760px) 92vw, 34vw"
              priority
            />
          ) : (
            <div className="monogram" aria-hidden>
              <span>{initials}</span>
            </div>
          )}
          <figcaption>
            {profile.role}
            <br />
            {profile.location}
          </figcaption>
        </figure>
        <div className="prose about__bio reveal" style={{ '--i': 3 } as React.CSSProperties}>
          {profile.bio.map((p, i) => (
            <p key={i} className={i === 0 ? 'lead' : undefined}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <header className="section__head">
          <p className="eyebrow">§ Skills</p>
          <h2 className="section__title">
            The <em>toolbox</em>
          </h2>
          <p className="legend">
            <span className="meter" data-level={5} aria-hidden>
              {[1, 2, 3, 4, 5].map((n) => <i key={n} />)}
            </span>
            Five dots = reach for it daily
          </p>
        </header>
        <div className="skills">
          {groups.map((g, gi) => (
            <div key={g.key} className="skills__group">
              <h3>
                <span className="mono">{String(gi + 1).padStart(2, '0')}</span> {g.label}
              </h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name}>
                    <span>{s.name}</span>
                    <span className="meter" data-level={s.level} aria-label={`${s.level} of 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={n <= s.level ? 'on' : undefined} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <header className="section__head">
          <p className="eyebrow">§ Path</p>
          <h2 className="section__title">
            School &amp; <em>certifications</em>
          </h2>
          <Link href="/credentials" className="link-underline">
            See every certificate →
          </Link>
        </header>
        <ol className="timeline">
          {credentials.map((c) => (
            <li key={c.id} className={`timeline__item timeline__item--${c.category}`}>
              <time dateTime={c.issued}>{formatDate(c.issued)}</time>
              <div>
                <span className="tag">{CREDENTIAL_CATEGORIES[c.category].replace(/s$/, '')}</span>
                <h3>{c.title}</h3>
                <p>{c.issuer}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
