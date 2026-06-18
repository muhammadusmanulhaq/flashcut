'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

type DemoResult = {
  title?: string
  summary: string
  chapters?: { time?: string; title: string }[]
  sample?: boolean
}

const loadingLines = [
  'Fetching the transcript…',
  'Reading every word so you don’t have to…',
  'Pulling out the key moments…',
  'Writing your gist…',
]

export function Demo() {
  const [url, setUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [result, setResult] = useState<DemoResult | null>(null)
  const [error, setError] = useState('')
  const [line, setLine] = useState(0)

  async function summarize(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim()) return
    setStatus('loading')
    setError('')
    setResult(null)

    // Cycle through the playful loading lines while we wait.
    const interval = setInterval(() => setLine((l) => (l + 1) % loadingLines.length), 1600)

    try {
      const res = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Something went wrong.')
      setResult(data)
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setStatus('error')
    } finally {
      clearInterval(interval)
    }
  }

  return (
    <section className="section demo" id="demo">
      <p className="eyebrow">Live demo</p>
      <h2 className="section__title">Try it right now — no sign-up</h2>
      <p className="section__lead">Paste a YouTube link and watch FlashCut do its thing.</p>

      <form className="demo__form" onSubmit={summarize}>
        <input
          className="demo__input"
          type="url"
          placeholder="https://youtube.com/watch?v=…"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <button className="btn" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Summarizing…' : 'Summarize'}
        </button>
      </form>

      <div className="demo__stage">
        <AnimatePresence mode="wait">
          {status === 'loading' ? (
            <motion.div
              key="loading"
              className="demo__loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="demo__spinner" aria-hidden>⚡️</div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  {loadingLines[line]}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          ) : null}

          {status === 'error' ? (
            <motion.div
              key="error"
              className="demo__error"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              😅 {error}
            </motion.div>
          ) : null}

          {status === 'done' && result ? (
            <motion.div
              key="result"
              className="demo__result"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              {result.sample ? (
                <span className="demo__sample-tag">Sample preview</span>
              ) : null}
              {result.title ? <h3 className="demo__result-title">{result.title}</h3> : null}
              <p className="demo__summary">{result.summary}</p>
              {result.chapters?.length ? (
                <ul className="demo__chapters">
                  {result.chapters.map((c, i) => (
                    <li key={i}>
                      {c.time ? <span className="demo__time">{c.time}</span> : null}
                      {c.title}
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}
