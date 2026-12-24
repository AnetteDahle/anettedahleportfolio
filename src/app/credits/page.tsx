import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getCredentials, getProfile, getSkills } from '@/lib/cms'
import { formatDate } from '@/lib/format'
import { CREDENTIAL_CATEGORIES, SKILL_GROUPS, type SkillGroup } from '@/lib/types'

export const metadata: Metadata = { title: 'Credits', description: 'Credits for the creation of this website.' }

export default async function CreditPage() {
  const [profile, skills, credentials] = await Promise.all([getProfile(), getSkills(), getCredentials()])

  return (
    <div className="page">
      <section className="wrap about">
        <header className="page__head about__head">
          <p className="eyebrow reveal">Credits · {profile.location}</p>
          <h1 className="page__title reveal" style={{ '--i': 1 } as React.CSSProperties}>
            Credit, where <em>Credit</em> is due
          </h1>
        </header>
        
        <div className="reveal" style={{ '--i': 3 } as React.CSSProperties}>
            <p>This website was built by <strong>{profile.name}</strong> using <Link href="https://nextjs.org/" className="link-underline" target="_blank" rel="noreferrer">Next.js</Link> and <Link href="https://tailwindcss.com/" className="link-underline" target="_blank" rel="noreferrer">Tailwind CSS</Link>. The source code is available on <Link href="https://github.com/AnetteDahle/anettedahleportfolio" className="link-underline" target="_blank" rel="noreferrer">GitHub</Link>. Content accessible via Strapi.</p>
        </div>
        <div className="reveal" style={{ '--i': 3 } as React.CSSProperties}>
            <p>API used to dynamically change the availability symbol fetched from <Link href="https://tidspunkt.no" className="link-underline" target="_blank" rel="noreferrer">tidspunkt.no</Link>.</p>
        </div>
        <div className="reveal" style={{ '--i': 3 } as React.CSSProperties}>
            <p>Custom CSS has been created for this website by Netlify's AI agent. And all code is maintained by {profile.name}.</p>
        </div>
        <div className="reveal" style={{ '--i': 3 } as React.CSSProperties}>
            <p></p>
        </div>
      </section>
    </div>
  )
}
