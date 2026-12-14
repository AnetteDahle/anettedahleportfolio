'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { PROJECT_CATEGORIES, type Project } from '@/lib/types'

/**
 * Editorial index of projects. On pointer devices, hovering a row reveals a
 * floating cover image that trails the cursor; on touch, covers show inline.
 */
export function WorkList({ projects, numbered = true }: { projects: Project[]; numbered?: boolean }) {
  const [active, setActive] = useState<string | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)

  const onMove = (e: React.PointerEvent<HTMLOListElement>) => {
    const el = previewRef.current
    if (!el) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    el.style.transform = `translate3d(${x + 28}px, ${y - 120}px, 0) rotate(${(x / box.width - 0.5) * 6}deg)`
  }

  return (
    <div className="worklist">
      <ol className="worklist__rows" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li key={p.slug} className="worklist__row" style={{ '--i': i } as React.CSSProperties}>
            <Link href={`/projects/${p.slug}`} onPointerEnter={() => setActive(p.slug)} onFocus={() => setActive(p.slug)} onBlur={() => setActive(null)}>
              {numbered && <span className="worklist__no">{String(i + 1).padStart(3, '0')}</span>}
              <span className="worklist__title">{p.title}</span>
              <span className="worklist__summary">{p.summary}</span>
              <span className="worklist__meta">
                <span className="tag">{PROJECT_CATEGORIES[p.category]}</span>
                <span className="worklist__year">{p.year}</span>
              </span>
              <span className="worklist__thumb">
                <Image src={p.cover.url} alt="" width={p.cover.width} height={p.cover.height} sizes="92vw" />
              </span>
              <span className="worklist__arrow" aria-hidden>↗</span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={previewRef} className={`worklist__preview ${active ? 'is-visible' : ''}`} aria-hidden>
        {projects.map((p) => (
          <Image
            key={p.slug}
            src={p.cover.url}
            alt=""
            width={p.cover.width}
            height={p.cover.height}
            sizes="380px"
            className={active === p.slug ? 'is-active' : undefined}
          />
        ))}
      </div>
    </div>
  )
}
