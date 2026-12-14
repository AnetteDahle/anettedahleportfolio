import type { Metadata } from 'next'
import { Instrument_Serif, JetBrains_Mono, Schibsted_Grotesk } from 'next/font/google'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { getProfile } from '@/lib/cms'
import './globals.css'

const display = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-display' })
const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' })

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProfile()
  return {
    title: { default: `${p.name} — ${p.role}`, template: `%s — ${p.name}` },
    description: p.intro,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile()
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader name={profile.name} timezone={profile.timezone} location={profile.location} />
        <main id="main">{children}</main>
        <SiteFooter profile={profile} />
        <div className="grain" aria-hidden />
      </body>
    </html>
  )
}
