'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

type FaqItem = { question: string; answer: string }

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section section--alt" id="faq">
      <p className="eyebrow">FAQ</p>
      <h2 className="section__title">Questions, answered</h2>
      <div className="faq">
        {items.map((item, i) => {
          const isOpen = open === i
          return (
            <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={item.question}>
              <button
                className="faq__q"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                type="button"
              >
                <span>{item.question}</span>
                <span className="faq__icon" aria-hidden>{isOpen ? '–' : '+'}</span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    className="faq__a-wrap"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="faq__a">{item.answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
