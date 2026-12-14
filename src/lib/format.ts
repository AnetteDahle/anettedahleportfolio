export const pad = (n: number, size = 2) => String(n).padStart(size, '0')

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' }) {
  if (!iso) return ''
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' })
}
