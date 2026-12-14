'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { formatDate } from '@/lib/format'
import { CREDENTIAL_CATEGORIES, type Credential, type CredentialCategory } from '@/lib/types'

type Filter = 'all' | CredentialCategory

const catalogNo = (c: Credential, i: number) => `${c.category === 'education' ? 'E' : 'C'}-${String(i + 1).padStart(2, '0')}`

export function CredentialGallery({ items, showFilters = true }: { items: Credential[]; showFilters?: boolean }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Stable catalogue numbers per category, independent of the active filter
  const numbered = useMemo(() => {
    const seen: Record<string, number> = {}
    return items.map((c) => {
      const n = seen[c.category] ?? 0
      seen[c.category] = n + 1
      return { ...c, no: catalogNo(c, n) }
    })
  }, [items])

  const visible = filter === 'all' ? numbered : numbered.filter((c) => c.category === filter)
  const current = openIndex === null ? null : visible[openIndex]

  const open = (i: number) => {
    setOpenIndex(i)
    dialogRef.current?.showModal()
  }
  const close = useCallback(() => {
    dialogRef.current?.close()
  }, [])
  const step = useCallback(
    (dir: number) => setOpenIndex((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step])

  const counts = {
    all: items.length,
    certification: items.filter((c) => c.category === 'certification').length,
    education: items.filter((c) => c.category === 'education').length,
  }

  return (
    <div className="gallery">
      {showFilters && (
        <div className="filters" role="tablist" aria-label="Filter credentials">
          {(['all', 'certification', 'education'] as Filter[]).map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={filter === key}
              className={`chip ${filter === key ? 'is-active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {key === 'all' ? 'Full archive' : CREDENTIAL_CATEGORIES[key]}
              <sup>{counts[key]}</sup>
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="empty">No credentials in this drawer yet.</p>
      ) : (
        <ul className="gallery__grid" key={filter}>
          {visible.map((c, i) => (
            <li key={c.id} className="plate" style={{ '--i': i } as React.CSSProperties}>
              <button className="plate__frame" onClick={() => open(i)} aria-label={`View ${c.title}`}>
                <Image
                  src={c.image.url}
                  alt={c.image.alt}
                  width={c.image.width}
                  height={c.image.height}
                  sizes="(max-width: 640px) 92vw, (max-width: 1100px) 45vw, 30vw"
                  quality={75}
                />
                <span className="plate__zoom" aria-hidden>View ⤢</span>
              </button>
              <div className="plate__label">
                <span className="plate__no">Cat. {c.no}</span>
                <h3>{c.title}</h3>
                <p>
                  {c.issuer} · {formatDate(c.issued)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setOpenIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close()
        }}
        aria-label={current?.title ?? 'Credential'}
      >
        {current && (
          <div className="lightbox__inner">
            <div className="lightbox__media">
              <Image
                key={current.id}
                src={current.image.url}
                alt={current.image.alt}
                width={current.image.width}
                height={current.image.height}
                sizes="(max-width: 900px) 92vw, 55vw"
                quality={85}
                priority
              />
            </div>
            <aside className="lightbox__info">
              <p className="eyebrow">
                Cat. {current.no} · {CREDENTIAL_CATEGORIES[current.category]}
              </p>
              <h2>{current.title}</h2>
              <dl className="specs">
                <div>
                  <dt>Issued by</dt>
                  <dd>{current.issuer}</dd>
                </div>
                <div>
                  <dt>{current.category === 'education' ? 'Completed' : 'Issued'}</dt>
                  <dd>{formatDate(current.issued, { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
                </div>
                {current.credentialId && (
                  <div>
                    <dt>Credential ID</dt>
                    <dd className="mono">{current.credentialId}</dd>
                  </div>
                )}
              </dl>
              <p>{current.description}</p>
              {current.skills.length > 0 && (
                <ul className="tags">
                  {current.skills.map((s) => (
                    <li key={s} className="tag">{s}</li>
                  ))}
                </ul>
              )}
              {current.verifyUrl && (
                <a className="btn btn--ghost" href={current.verifyUrl} target="_blank" rel="noreferrer">
                  Verify credential ↗
                </a>
              )}
              <div className="lightbox__nav">
                <button onClick={() => step(-1)} aria-label="Previous">←</button>
                <span className="mono">
                  {String((openIndex ?? 0) + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
                </span>
                <button onClick={() => step(1)} aria-label="Next">→</button>
              </div>
            </aside>
            <button className="lightbox__close" onClick={close} aria-label="Close">
              ×
            </button>
          </div>
        )}
      </dialog>
    </div>
  )
}
