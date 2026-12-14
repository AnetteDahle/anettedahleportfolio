import { revalidatePath } from 'next/cache'

/**
 * Called by a Strapi webhook (Settings → Webhooks) on entry publish/update/delete
 * so content changes appear immediately instead of after the cache window.
 * Configure the webhook URL as https://<site>/api/revalidate and add the header
 * `x-webhook-secret: <STRAPI_WEBHOOK_SECRET>`.
 */
export async function POST(request: Request) {
  const secret = process.env.STRAPI_WEBHOOK_SECRET
  const provided = request.headers.get('x-webhook-secret') ?? new URL(request.url).searchParams.get('secret')
  if (!secret || provided !== secret) {
    return Response.json({ ok: false, error: 'Invalid secret' }, { status: 401 })
  }
  revalidatePath('/', 'layout')
  return Response.json({ ok: true, revalidated: true, at: new Date().toISOString() })
}
