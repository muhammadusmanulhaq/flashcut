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

// Mock "library" of educational videos for the glossy cover.
const coverThumbs = [
  { title: 'Intro to Neural Networks', time: '12:04', from: '#ff6b4a', to: '#ffc247' },
  { title: 'Calculus in 20 Minutes', time: '19:32', from: '#6fd8c2', to: '#3aa0ff' },
  { title: 'How the Internet Works', time: '08:15', from: '#a06bff', to: '#ff6bd6' },
  { title: 'A Short History of Rome', time: '24:51', from: '#ff8a3a', to: '#ff4d6d' },
]

export function Demo() {
  const [url, setUrl] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [result, setResult] = useState<DemoResult | null>(null)
  const [error, setError] = useState('')
  const [line, setLine] = useState(0)

  // Once the user starts, the cover slides away and the demo recenters.
  const started = status !== 'idle'

  async function summarize(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim()) return
    setStatus('loading')
    setError('')
    setResult(null)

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
      <div className={`demo__layout ${started ? 'demo__layout--solo' : ''}`}>
        <div className={`demo__left ${started ? 'demo__left--center' : ''}`}>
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
                  {result.sample ? <span className="demo__sample-tag">Sample preview</span> : null}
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
        </div>

        <AnimatePresence>
          {!started ? (
            <motion.div
              key="cover"
              className="demo__right"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ x: '140%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 90, damping: 18 }}
            >
              <div className="demo__cover">
                <div className="demo__cover-sheen" aria-hidden />
                <div className="demo__cover-head">
                  <span className="demo__cover-dot" />
                  <span className="demo__cover-dot" />
                  <span className="demo__cover-dot" />
                  <span className="demo__cover-label">Your watch list</span>
                </div>
                <div className="demo__thumbs">
                  {coverThumbs.map((t) => (
                    <div className="thumb" key={t.title}>
                      <div
                        className="thumb__img"
                        style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                      >
                        <span className="thumb__play" aria-hidden>▶</span>
                        <span className="thumb__time">{t.time}</span>
                      </div>
                      <p className="thumb__title">{t.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}
