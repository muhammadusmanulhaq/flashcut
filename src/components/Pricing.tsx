'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

type Plan = {
  name: string
  tagline?: string | null
  priceMonthly: number
  priceYearly?: number | null
  highlighted?: boolean | null
  ctaLabel?: string | null
  features?: { text: string }[] | null
}

export function Pricing({ plans }: { plans: Plan[] }) {
  const [yearly, setYearly] = useState(false)

  return (
    <section className="section" id="pricing">
      <p className="eyebrow">Pricing</p>
      <h2 className="section__title">Simple plans that grow with you</h2>

      <div className="billing-toggle" role="group" aria-label="Billing period">
        <button
          className={!yearly ? 'is-active' : ''}
          onClick={() => setYearly(false)}
          type="button"
        >
          Monthly
        </button>
        <button
          className={yearly ? 'is-active' : ''}
          onClick={() => setYearly(true)}
          type="button"
        >
          Yearly <span className="billing-toggle__save">save 25%</span>
        </button>
      </div>

      <div className="plans">
        {plans.map((plan) => {
          const price = yearly && plan.priceYearly != null ? plan.priceYearly : plan.priceMonthly
          return (
            <motion.div
              key={plan.name}
              className={`plan ${plan.highlighted ? 'plan--featured' : ''}`}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {plan.highlighted ? <span className="plan__badge">Most popular</span> : null}
              <h3 className="plan__name">{plan.name}</h3>
              {plan.tagline ? <p className="plan__tagline">{plan.tagline}</p> : null}
              <div className="plan__price">
                <span className="plan__currency">$</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={price}
                    className="plan__amount"
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {price}
                  </motion.span>
                </AnimatePresence>
                <span className="plan__per">/mo</span>
              </div>
              <ul className="plan__features">
                {(plan.features || []).map((f, i) => (
                  <li key={i}>
                    <span className="plan__check" aria-hidden>✓</span>
                    {f.text}
                  </li>
                ))}
              </ul>
              <a href="#waitlist" className={`btn ${plan.highlighted ? '' : 'btn--ghost'} plan__cta`}>
                {plan.ctaLabel || 'Get started'}
              </a>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
