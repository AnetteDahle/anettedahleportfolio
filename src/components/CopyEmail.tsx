'use client'

import { useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="copy-email">
      <a href={`mailto:${email}`} className="copy-email__link">
        {email}
      </a>
      <button
        className="chip"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
          } catch {
            window.location.href = `mailto:${email}`
          }
        }}
      >
        {copied ? 'Copied ✓' : 'Copy'}
      </button>
    </div>
  )
}
