import Link from 'next/link'
import type { Profile } from '@/lib/types'

export function SiteFooter({ profile }: { profile: Profile }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <p className="eyebrow">Have something worth building?</p>
        <Link href="/contact" className="site-footer__cta">
          Say <em>hei</em> <span aria-hidden>→</span>
        </Link>
      </div>
      <div className="site-footer__grid">
        <div>
          <p className="eyebrow">Elsewhere</p>
          <ul className="plain">
            {profile.socials.map((s) => (
              <li key={s.url + s.label}>
                <a href={s.url} target="_blank" rel="noreferrer" className="link-underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Index</p>
          <ul className="plain">
            <li><Link className="link-underline" href="/projects">Work</Link></li>
            <li><Link className="link-underline" href="/credentials">Credentials</Link></li>
            <li><Link className="link-underline" href="/about">About</Link></li>
            <li><Link className="link-underline" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="site-footer__colophon">
          <p className="eyebrow">Credits</p>
          <ul className="plain">
            <li><Link className="link-underline" href="/credits">Credits</Link></li>
          </ul>
          {/* <p className="eyebrow">Colophon</p>
          <p>
            Set in Instrument Serif, Schibsted Grotesk &amp; JetBrains Mono. Built with Next.js, content from Strapi, images through Netlify Image CDN.
          </p> */}
        </div>
      </div>
      <p className="site-footer__wordmark" aria-hidden>
        {profile.name}
      </p>
      <p className="site-footer__legal">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
    </footer>
  )
}
