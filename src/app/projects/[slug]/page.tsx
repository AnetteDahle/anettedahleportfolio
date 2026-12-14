import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, getProjects } from '@/lib/cms'
import { PROJECT_CATEGORIES } from '@/lib/types'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug)
  return project ? { title: project.title, description: project.summary } : {}
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const projects = await getProjects()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="case">
      <header className="wrap case__head">
        <Link href="/projects" className="back link-underline">
          ← All work
        </Link>
        <p className="eyebrow reveal">
          No. {String(index + 1).padStart(3, '0')} · {PROJECT_CATEGORIES[project.category]} · {project.year}
        </p>
        <h1 className="case__title reveal" style={{ '--i': 1 } as React.CSSProperties}>
          {project.title}
        </h1>
        <p className="case__summary reveal" style={{ '--i': 2 } as React.CSSProperties}>
          {project.summary}
        </p>
      </header>

      <figure className="case__cover reveal" style={{ '--i': 3 } as React.CSSProperties}>
        <Image
          src={project.cover.url}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes="(max-width: 1400px) 100vw, 1400px"
          quality={85}
          priority
        />
      </figure>

      <div className="wrap case__body">
        <aside className="case__specs">
          <dl className="specs">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{PROJECT_CATEGORIES[project.category]}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>
                <ul className="tags">
                  {project.stack.map((s) => (
                    <li key={s} className="tag">{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          <div className="case__links">
            {project.liveUrl && (
              <a className="btn" href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit live ↗
              </a>
            )}
            {project.repoUrl && (
              <a className="btn btn--ghost" href={project.repoUrl} target="_blank" rel="noreferrer">
                Source code ↗
              </a>
            )}
          </div>
        </aside>
        <div className="prose">
          {project.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      {next && next.slug !== project.slug && (
        <Link href={`/projects/${next.slug}`} className="wrap next-project">
          <span className="eyebrow">Next in the index</span>
          <span className="next-project__title">
            {next.title} <span aria-hidden>→</span>
          </span>
        </Link>
      )}
    </article>
  )
}
