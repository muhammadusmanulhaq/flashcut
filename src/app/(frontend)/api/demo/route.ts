import { NextResponse } from 'next/server'

// Sample shown when no n8n webhook is configured, or as a safe fallback.
const SAMPLE = {
  title: 'How great teams make decisions (sample)',
  summary:
    'This is a sample summary. Connect your n8n workflow (set N8N_WEBHOOK_URL) to summarize real videos. The talk argues that the best teams optimize for reversible decisions: move fast on choices that are easy to undo, and slow down only for the few that are not. It introduces a simple two-axis framework — impact vs. reversibility — and walks through three real examples of teams that shipped faster by pushing decisions to the people closest to the work.',
  chapters: [
    { time: '00:00', title: 'Why decision speed beats decision perfection' },
    { time: '03:20', title: 'The impact vs. reversibility framework' },
    { time: '08:40', title: 'Pushing decisions to the edges' },
    { time: '14:05', title: 'Three teams that got it right' },
  ],
  sample: true,
}

// Very small best-effort in-memory rate limiter (per warm instance).
const hits = new Map<string, { count: number; reset: number }>()
const LIMIT = 5
const WINDOW_MS = 60_000

function rateLimited(ip: string) {
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > LIMIT
}

const YT = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: 'Whoa, slow down a sec — try again in a minute.' },
      { status: 429 },
    )
  }

  let url = ''
  try {
    const body = await req.json()
    url = String(body?.url || '').trim()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (!url) return NextResponse.json({ error: 'Please paste a video URL.' }, { status: 400 })
  if (!YT.test(url)) {
    return NextResponse.json({ error: 'That doesn’t look like a YouTube link.' }, { status: 400 })
  }

  const webhook = process.env.N8N_WEBHOOK_URL
  if (!webhook) {
    // No workflow wired up yet — return the sample so the page still demos well.
    return NextResponse.json(SAMPLE)
  }

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 60_000)
    const res = await fetch(webhook, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.N8N_WEBHOOK_SECRET
          ? { 'x-flashcut-secret': process.env.N8N_WEBHOOK_SECRET }
          : {}),
      },
      body: JSON.stringify({ url }),
      signal: controller.signal,
    })
    clearTimeout(timeout)

    if (!res.ok) throw new Error(`Workflow responded ${res.status}`)
    const data = await res.json()

    return NextResponse.json({
      title: data.title ?? null,
      summary: data.summary ?? 'No summary was returned.',
      chapters: Array.isArray(data.chapters) ? data.chapters : [],
    })
  } catch {
    return NextResponse.json(
      { error: 'The summarizer is taking a nap. Please try again shortly.' },
      { status: 502 },
    )
  }
}
