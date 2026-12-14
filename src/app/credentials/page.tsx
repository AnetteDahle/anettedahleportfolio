import type { Metadata } from 'next'
import { CredentialGallery } from '@/components/CredentialGallery'
import { getCredentials } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Credentials',
  description: 'IT certifications and completed education — the full archive with verification links.',
}

export default async function CredentialsPage() {
  const credentials = await getCredentials()
  const certs = credentials.filter((c) => c.category === 'certification').length
  const edu = credentials.length - certs
  return (
    <section className="wrap page">
      <header className="page__head">
        <p className="eyebrow reveal">The archive · {credentials.length} items</p>
        <h1 className="page__title reveal" style={{ '--i': 1 } as React.CSSProperties}>
          Proof, <em>framed.</em>
        </h1>
        <p className="page__lede reveal" style={{ '--i': 2 } as React.CSSProperties}>
          {certs} certifications and {edu} completed qualifications in IT. Click any piece to see it up close, along with its credential ID and a link to verify it
          with the issuer.
        </p>
      </header>
      <CredentialGallery items={credentials} />
    </section>
  )
}
