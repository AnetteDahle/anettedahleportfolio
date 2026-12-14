'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const NAV = [
  { href: '/projects', label: 'Work' },
  { href: '/credentials', label: 'Credentials' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

function Clock({ timezone, location }: { timezone: string; location: string }) {
  const [now, setNow] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: timezone })
    const tick = () => setNow(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [timezone])
  return (
    <span className="clock" title={`Local time in ${location}`}>
      <span className="clock__dot" aria-hidden />
      {location.split(',')[0]} <span className="clock__time">{now ?? '--:--'}</span>
    </span>
  )
}

export function SiteHeader({ name, timezone, location }: { name: string; timezone: string; location: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')

  return (
    <header className={`site-header ${open ? 'is-open' : ''}`}>
      <Link href="/" className="brand" aria-label={`${name} — home`}>
        <span className="brand__mark">{initials}</span>
        <span className="brand__name">{name}</span>
      </Link>
      <nav className="site-nav" aria-label="Primary">
        {NAV.map((item, i) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
          return (
            <Link key={item.href} href={item.href} className={active ? 'is-active' : undefined} aria-current={active ? 'page' : undefined}>
              <span className="site-nav__no">{String(i + 1).padStart(2, '0')}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>
      <Clock timezone={timezone} location={location} />
      <button className="menu-btn" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
        <span />
        <span />
      </button>
    </header>
  )
}
