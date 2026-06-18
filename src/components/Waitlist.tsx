'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function join(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'waitlist' }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Could not sign you up.')
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign you up.')
      setStatus('error')
    }
  }

  return (
    <section className="section waitlist" id="waitlist">
      <div className="waitlist__card">
        <span className="waitlist__emoji" aria-hidden>🎉</span>
        <h2 className="waitlist__title">Be first to flash through your watch list</h2>
        <p className="waitlist__sub">
          Join the early-access waitlist. No spam — just one email when FlashCut opens up.
        </p>

        <AnimatePresence mode="wait">
          {status === 'done' ? (
            <motion.div
              key="success"
              className="waitlist__success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            >
              ✅ You’re on the list! We’ll be in touch.
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className="waitlist__form"
              onSubmit={join}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <input
                className="demo__input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button className="btn" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Joining…' : 'Join the waitlist'}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
        {status === 'error' ? <p className="waitlist__error">😬 {error}</p> : null}
      </div>
    </section>
  )
}
