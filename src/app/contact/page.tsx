import type { Metadata } from 'next'
import { ContactForm } from '@/components/ContactForm'
import { CopyEmail } from '@/components/CopyEmail'
import { SocialIcon } from '@/components/SocialIcon'
import { getProfile } from '@/lib/cms'

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch — email, social links and a contact form.' }

export default async function ContactPage() {
  const profile = await getProfile()
  return (
    <section className="wrap page contact">
      <header className="page__head contact__head">
        <p className="eyebrow reveal">Contact · usually replies within two working days</p>
        <h1 className="page__title reveal" style={{ '--i': 1 } as React.CSSProperties}>
          Let’s <em>talk.</em>
        </h1>
        <p className="status reveal" style={{ '--i': 2 } as React.CSSProperties}>
          <span className="status__dot" aria-hidden /> {profile.availability}
        </p>
      </header>

      <div className="contact__grid">
        <div className="contact__direct reveal" style={{ '--i': 3 } as React.CSSProperties}>
          <p className="eyebrow">Write directly</p>
          <CopyEmail email={profile.email} />

          <p className="eyebrow">Find me elsewhere</p>
          <ul className="socials">
            {profile.socials.map((s) => (
              <li key={s.url + s.label}>
                <a href={s.url} target="_blank" rel="noreferrer me">
                  <SocialIcon platform={s.platform} />
                  <span className="socials__label">{s.label}</span>
                  <span className="socials__handle">{s.handle}</span>
                  <span className="socials__arrow" aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="contact__form reveal" style={{ '--i': 4 } as React.CSSProperties}>
          <p className="eyebrow">Or leave a note</p>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
