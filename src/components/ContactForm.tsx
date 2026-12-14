'use client'

import { useState } from 'react'

type Status = 'idle' | 'sending' | 'sent' | 'error'
const TOPICS = ['A job or internship', 'A freelance project', 'Just saying hei']

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const next: Record<string, string> = {}
    if (!String(data.get('name') ?? '').trim()) next.name = 'Tell me who you are.'
    const email = String(data.get('email') ?? '')
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'That email address looks off.'
    if (String(data.get('message') ?? '').trim().length < 10) next.message = 'A sentence or two, please.'
    setErrors(next)
    if (Object.keys(next).length) return

    setStatus('sending')
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-sent" role="status">
        <p className="eyebrow">Received</p>
        <p className="form-sent__big">
          Takk! Your note is <em>on my desk.</em>
        </p>
        <p>I read everything personally and usually reply within two working days.</p>
        <button className="btn btn--ghost" onClick={() => setStatus('idle')}>
          Write another
        </button>
      </div>
    )
  }

  return (
    <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} noValidate className="form">
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Don’t fill this out: <input name="bot-field" />
        </label>
      </p>

      <fieldset className="form__topics">
        <legend>I’m writing about</legend>
        {TOPICS.map((t, i) => (
          <label key={t} className="radio">
            <input type="radio" name="topic" value={t} defaultChecked={i === 0} />
            <span>{t}</span>
          </label>
        ))}
      </fieldset>

      <label className={`field ${errors.name ? 'has-error' : ''}`}>
        <span>Your name</span>
        <input name="name" type="text" autoComplete="name" placeholder="Ola Nordmann" aria-invalid={!!errors.name} />
        {errors.name && <small>{errors.name}</small>}
      </label>
      <label className={`field ${errors.email ? 'has-error' : ''}`}>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" placeholder="ola@company.no" aria-invalid={!!errors.email} />
        {errors.email && <small>{errors.email}</small>}
      </label>
      <label className={`field ${errors.message ? 'has-error' : ''}`}>
        <span>Message</span>
        <textarea name="message" rows={5} placeholder="What are your inquiries, and where do I fit in?" aria-invalid={!!errors.message} />
        {errors.message && <small>{errors.message}</small>}
      </label>

      {status === 'error' && (
        <p className="form__error" role="alert">
          Something went wrong sending that. Try again, or email me directly.
        </p>
      )}
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message →'}
      </button>
    </form>
  )
}
