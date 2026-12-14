import type { Metadata } from 'next'
import { ProjectExplorer } from '@/components/ProjectExplorer'
import { getProjects } from '@/lib/cms'

export const metadata: Metadata = { title: 'Work', description: 'An index of developer projects — web apps, infrastructure, tools and academic work.' }

export default async function ProjectsPage() {
  const projects = await getProjects()
  const years = projects.map((p) => p.year)
  return (
    <section className="wrap page">
      <header className="page__head">
        <p className="eyebrow reveal">Index of work · {years.length ? `${Math.min(...years)}–${Math.max(...years)}` : '—'}</p>
        <h1 className="page__title reveal" style={{ '--i': 1 } as React.CSSProperties}>
          Work, <em>filed.</em>
        </h1>
        <p className="page__lede reveal" style={{ '--i': 2 } as React.CSSProperties}>
          Products, pipelines and the occasional yak shave. Filter by category, hover for a glimpse, click for the full story.
        </p>
      </header>
      <ProjectExplorer projects={projects} />
    </section>
  )
}
