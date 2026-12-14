import Image from 'next/image'
import Link from 'next/link'
import { Emph } from '@/components/Emph'
import { WorkList } from '@/components/WorkList'
import { getCredentials, getProfile, getProjects, getSkills } from '@/lib/cms'
import { pad } from '@/lib/format'

export default async function Home() {
  const [profile, projects, credentials, skills] = await Promise.all([getProfile(), getProjects(), getCredentials(), getSkills()])
  const featured = projects.filter((p) => p.featured)
  const shown = featured.length ? featured : projects.slice(0, 3)
  const certs = credentials.filter((c) => c.category === 'certification')
  const edu = credentials.filter((c) => c.category === 'education')
  const marquee = skills.map((s) => s.name)

  return (
    <>
      <section className="hero wrap">
        <p className="eyebrow reveal" style={{ '--i': 0 } as React.CSSProperties}>
          Portfolio · Edition {new Date().getFullYear()}
        </p>
        <h1 className="hero__title reveal" style={{ '--i': 1 } as React.CSSProperties}>
          <Emph text={profile.headline} />
        </h1>
        <div className="hero__aside reveal" style={{ '--i': 3 } as React.CSSProperties}>
          <p className="hero__intro">{profile.intro}</p>
          <dl className="ledger">
            <div>
              <dt>Projects</dt>
              <dd>{pad(projects.length)}</dd>
            </div>
            <div>
              <dt>Certifications</dt>
              <dd>{pad(certs.length)}</dd>
            </div>
            <div>
              <dt>Diplomas</dt>
              <dd>{pad(edu.length)}</dd>
            </div>
          </dl>
          <p className="status">
            <span className="status__dot" aria-hidden /> {profile.availability}
          </p>
        </div>
        <div className="hero__actions reveal" style={{ '--i': 4 } as React.CSSProperties}>
          <Link href="/projects" className="btn">
            See the work →
          </Link>
          <Link href="/credentials" className="btn btn--ghost">
            Inspect credentials
          </Link>
        </div>
      </section>

      <div className="marquee" aria-label="Skills">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((s, i) => (
            <span key={i} aria-hidden={i >= marquee.length}>
              {s}
              <i aria-hidden>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="section wrap">
        <header className="section__head">
          <p className="eyebrow">§ 01 — Selected work</p>
          <h2 className="section__title">
            <em>Current</em> Projects
          </h2>
          <Link href="/projects" className="link-underline">
            Full index ({projects.length}) →
          </Link>
        </header>
        <WorkList projects={shown} />
      </section>

      <section className="section wrap proof">
        <div className="proof__text">
          <p className="eyebrow">§ 02 — Credentials</p>
          <h2 className="section__title">
            Proof, <em>framed.</em>
          </h2>
          <p>
            {certs.length} industry certifications and {edu.length} completed qualifications — each one earned in a lab before it was earned on paper. Every
            certificate is in the archive, with issue dates and verification links.
          </p>
          <Link href="/credentials" className="btn">
            Open the archive →
          </Link>
        </div>
        <Link href="/credentials" className="proof__stack" aria-label="Open the credentials archive">
          {credentials.slice(0, 3).map((c, i) => (
            <span key={c.id} className={`proof__card proof__card--${i}`}>
              <Image src={c.image.url} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes="(max-width: 760px) 60vw, 26vw" />
            </span>
          ))}
        </Link>
      </section>
    </>
  )
}
