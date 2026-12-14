'use client'

import { useMemo, useState } from 'react'
import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from '@/lib/types'
import { WorkList } from './WorkList'

type Filter = 'all' | ProjectCategory

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length }
    for (const p of projects) c[p.category] = (c[p.category] ?? 0) + 1
    return c
  }, [projects])
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter)
  const options: Filter[] = ['all', ...(Object.keys(PROJECT_CATEGORIES) as ProjectCategory[]).filter((k) => counts[k])]

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter projects by category">
        {options.map((key) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            className={`chip ${filter === key ? 'is-active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {key === 'all' ? 'Everything' : PROJECT_CATEGORIES[key]}
            <sup>{counts[key]}</sup>
          </button>
        ))}
      </div>
      {visible.length ? (
        <WorkList key={filter} projects={visible} />
      ) : (
        <p className="empty">Nothing filed under this category yet.</p>
      )}
    </>
  )
}
