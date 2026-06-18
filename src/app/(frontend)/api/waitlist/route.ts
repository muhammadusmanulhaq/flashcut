import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@/payload.config'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  let email = ''
  let source = 'waitlist'
  try {
    const body = await req.json()
    email = String(body?.email || '').trim().toLowerCase()
    if (body?.source) source = String(body.source)
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 })
  }

  try {
    const payload = await getPayload({ config: await config })
    await payload.create({
      collection: 'signups',
      data: { email, source: source as 'waitlist' | 'demo' | 'footer' },
    })
    return NextResponse.json({ ok: true })
  } catch (err: unknown) {
    // Unique-index violation = already signed up. Treat as success.
    const message = err instanceof Error ? err.message : ''
    if (/duplicate|unique|E11000/i.test(message)) {
      return NextResponse.json({ ok: true, already: true })
    }
    return NextResponse.json(
      { error: 'Could not sign you up right now. Please try again.' },
      { status: 500 },
    )
  }
}
