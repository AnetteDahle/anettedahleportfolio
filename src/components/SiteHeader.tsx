'use client'

import { faGlobe } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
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
  const [isOnline, setIsOnline] = useState<boolean>(false)
  const [isHoliday, setIsHoliday] = useState<string[]>([])
  const [attribution, setAttribution] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: timezone })
    const workingHours = new Intl.DateTimeFormat('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: timezone })
    const tick = () => {
      const date = new Date()

        // Get the current year according to the clock's timezone
      const year = new Intl.DateTimeFormat('en', {
        year: 'numeric',
        timeZone: timezone
      }).format(date)

      const fetchHolidays = async () => {
        try {
          const response = await fetch(
            `https://tidspunkt.no/api/kalender/?type=helligdager&year=${year}`
          )

          if (!response.ok) {
            throw new Error('Failed to fetch holidays')
          }

          const result = await response.json()

          setIsHoliday(result.data.map((holiday: { date: string }) => holiday.date))
          setAttribution(result.attribution)
        } catch (error) {
          console.error('Could not fetch Norwegian holidays:', error)
          
        }
      }

      fetchHolidays()

      setNow(fmt.format(date))
      const parts = workingHours.formatToParts(date)
      const weekday = parts.find(p => p.type === 'weekday')?.value
      const hour = Number(parts.find(p => p.type === 'hour')?.value)
      const minute = Number(parts.find(p => p.type === 'minute')?.value)

      const isWeekday = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(weekday ?? '') && !isHoliday
      const time = hour * 60 + minute
      setIsOnline(isWeekday && time >= 480 && time < 961) // 08:00–16:00
    }
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [timezone])
  return (
    <>
      <span className="clock" title={`Local time in ${location}`}>
        <span className="clock__dot" style={{ background: isOnline ? 'var(--online)' : 'var(--accent)' }} aria-hidden />
        {location.split(',')[1]} <span className="clock__time">{now ?? '--:--'}</span>
        {/* <FontAwesomeIcon icon={faGlobe} className="lang__icon" aria-hidden /> */}
      </span>
    </>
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
      <button className="menu-btn" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}></button>
    </header>
  )
}
